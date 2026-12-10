#!/usr/bin/env python3
"""
Aplica a identidade visual da VTX Tech em fotos.

Uso básico (processa tudo que estiver na pasta "fotos"):
    python aplicar_identidade.py

Opções:
    python aplicar_identidade.py --formato retrato
    python aplicar_identidade.py --largura 1080      (reduz para um tamanho fixo)
    python aplicar_identidade.py --para-site         (fotos do carrossel do site)
    python aplicar_identidade.py --png               (sem compressão)
    python aplicar_identidade.py --formato story --entrada minhas_fotos --saida prontas
    python aplicar_identidade.py --sem-texto

O texto da foto vem do nome do arquivo:
    "Troca de analógico.jpg"  ->  "Troca de analógico"
    "limpeza_ps5.jpg"         ->  "Limpeza ps5"
"""
import argparse
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps

# ---- Identidade da marca (altere aqui se a marca mudar) ----
TINTA = (12, 17, 22)        # fundo escuro da marca
LARANJA = (255, 107, 15)
CIANO = (28, 180, 220)
BRANCO = (245, 247, 250)

# Proporções (largura, altura). O tamanho final usa a resolução máxima da foto.
FORMATOS = {
    "quadrado": (1, 1),     # feed do Instagram
    "retrato": (4, 5),      # feed vertical
    "story": (9, 16),       # stories / status do WhatsApp
    "site": (4, 3),         # hero ou galeria do site
    "original": None,
}
PASTA = Path(__file__).parent
EXTENSOES = {".jpg", ".jpeg", ".png", ".webp"}


def fonte(tamanho):
    caminho = PASTA / "assets" / "Manrope.ttf"
    try:
        f = ImageFont.truetype(str(caminho), tamanho)
        f.set_variation_by_name("ExtraBold")
        return f
    except Exception:
        for alt in ["arialbd.ttf", "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
                    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]:
            try:
                return ImageFont.truetype(alt, tamanho)
            except Exception:
                pass
        return ImageFont.load_default()


def degrade(tamanho, inicio, fim, alpha_max, cima=False):
    """Camada escura que surge suavemente (para o texto ficar legível)."""
    w, h = tamanho
    camada = Image.new("RGBA", tamanho, TINTA + (0,))
    mascara = Image.new("L", tamanho, 0)
    d = ImageDraw.Draw(mascara)
    a, b = int(h * inicio), int(h * fim)
    for y in range(a, b):
        t = (y - a) / max(1, b - a)
        if cima:
            t = 1 - t
        d.line([(0, y), (w, y)], fill=int(alpha_max * t ** 1.6))
    if not cima:
        d.rectangle([0, b, w, h], fill=alpha_max)
    camada.putalpha(mascara)
    return camada


def grade_tecnica(tamanho, passo, inicio):
    """Grade sutil, igual à da capa, só na parte de baixo da foto."""
    w, h = tamanho
    camada = Image.new("RGBA", tamanho, (0, 0, 0, 0))
    d = ImageDraw.Draw(camada)
    y0 = int(h * inicio)
    for x in range(0, w, passo):
        d.line([(x, y0), (x, h)], fill=CIANO + (16,), width=max(1, passo // 40))
    for y in range(y0 - y0 % passo, h, passo):
        alpha = int(18 * (y - y0) / max(1, h - y0))
        d.line([(0, y), (w, y)], fill=CIANO + (max(0, alpha),), width=max(1, passo // 40))
    return camada


def cantoneira(d, x, y, c, l, larg, cor, inverter=False):
    """Canto chanfrado no estilo dos painéis da capa."""
    s = -1 if inverter else 1
    pts = [(x, y + s * (c + l)), (x, y + s * c), (x + s * c, y), (x + s * (c + l), y)]
    d.line(pts, fill=cor, width=larg, joint="curve")


def quebrar(texto, f, largura_max, d):
    linhas, atual = [], ""
    for palavra in texto.split():
        teste = f"{atual} {palavra}".strip()
        if d.textlength(teste, font=f) <= largura_max or not atual:
            atual = teste
        else:
            linhas.append(atual)
            atual = palavra
    return linhas + [atual] if atual else linhas


def tamanho_final(foto, proporcao, largura):
    """Maior recorte possível da foto na proporção pedida, sem perder resolução."""
    w, h = foto.size
    if proporcao:
        pw, ph = proporcao
        w, h = (w, round(w * ph / pw)) if w * ph <= h * pw else (round(h * pw / ph), h)
    if largura and largura < w:  # só reduz se você pedir uma largura menor
        w, h = largura, round(h * largura / w)
    return w, h


def aplicar(caminho, destino, formato, texto, largura=None, png=False, site=False):
    foto = ImageOps.exif_transpose(Image.open(caminho)).convert("RGB")
    original = foto.size
    tam = tamanho_final(foto, FORMATOS[formato], largura)
    foto = ImageOps.fit(foto, tam, Image.LANCZOS)
    if tam[0] < original[0] * 0.8:  # reduziu bastante: devolve a nitidez perdida
        foto = foto.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
    w, h = foto.size
    if w < 1080:
        print(f"  Aviso: {Path(caminho).name} tem só {w}px de largura; use uma foto maior para melhor nitidez.")
    s = w / 1080

    # Tratamento leve de cor para casar com a paleta escura
    foto = ImageEnhance.Contrast(foto).enhance(1.06)
    foto = ImageEnhance.Color(foto).enhance(0.92)
    img = foto.convert("RGBA")

    img.alpha_composite(degrade((w, h), 0.0, 0.22, 120, cima=True))
    img.alpha_composite(degrade((w, h), 0.50, 0.92, 225))
    img.alpha_composite(grade_tecnica((w, h), int(40 * s), 0.62))

    d = ImageDraw.Draw(img)
    m, c, l, larg = int(30 * s), int(34 * s), int(96 * s), max(3, int(5 * s))
    if not site:  # no site, os cantos e a logo já existem na própria página
        cantoneira(d, m, m, c, l, larg, LARANJA)
        cantoneira(d, w - m, h - m, c, l, larg, CIANO, inverter=True)

    # Logo no topo direito
    if not site:
        logo = Image.open(PASTA / "assets" / "logo.png").convert("RGBA")
        lw = int(230 * s)
        logo = logo.resize((lw, int(logo.height * lw / logo.width)), Image.LANCZOS)
        img.alpha_composite(logo, (w - lw - int(56 * s), int(56 * s)))

    # Título do serviço, com o traço laranja + ciano acima
    if texto:
        f = fonte(int(62 * s))
        margem = int(64 * s)
        linhas = quebrar(texto, f, w - margem * 2 - int(80 * s), d)
        alt_linha = int(74 * s)
        y = h - margem - int(20 * s) - (int(40 * s) if site else 0) - alt_linha * len(linhas)
        d.rectangle([margem, y - int(28 * s), margem + int(64 * s), y - int(22 * s)], fill=LARANJA)
        d.rectangle([margem + int(76 * s), y - int(28 * s), margem + int(100 * s), y - int(22 * s)], fill=CIANO)
        for i, linha in enumerate(linhas):
            d.text((margem, y + i * alt_linha), linha, font=f, fill=BRANCO)

    if png:
        img.convert("RGB").save(destino.with_suffix(".png"), optimize=True)
    else:  # JPEG em qualidade máxima, sem compressão de cor (subsampling=0)
        img.convert("RGB").save(destino, quality=97, subsampling=0)


def main():
    p = argparse.ArgumentParser(description="Aplica a identidade VTX Tech em fotos.")
    p.add_argument("--entrada", default=str(PASTA / "fotos"))
    p.add_argument("--saida", default=str(PASTA / "prontas"))
    p.add_argument("--formato", choices=FORMATOS, default="quadrado")
    p.add_argument("--sem-texto", action="store_true")
    p.add_argument("--largura", type=int, help="largura final em px (ex.: 1080). Sem isso, mantém a resolução da foto")
    p.add_argument("--para-site", action="store_true", help="modo carrossel do site: formato retrato, até 2400 px, sem cantos nem logo (a página já tem)")
    p.add_argument("--png", action="store_true", help="salva em PNG, sem nenhuma compressão com perda")
    a = p.parse_args()

    if a.para_site:
        a.formato, a.largura = "retrato", a.largura or 2400
    entrada, saida = Path(a.entrada), Path(a.saida)
    saida.mkdir(parents=True, exist_ok=True)
    fotos = sorted(x for x in entrada.iterdir() if x.suffix.lower() in EXTENSOES)
    if not fotos:
        print(f"Nenhuma foto encontrada em '{entrada}'. Coloque arquivos .jpg ou .png lá e rode de novo.")
        return
    for foto in fotos:
        texto = None if a.sem_texto else foto.stem.replace("_", " ").replace("-", " ").strip().capitalize()
        destino = saida / f"{foto.stem}_{a.formato}.jpg"
        aplicar(foto, destino, a.formato, texto, a.largura, a.png, a.para_site)
        saida_real = destino.with_suffix(".png") if a.png else destino
        print(f"Pronta: {saida_real.name} ({saida_real.stat().st_size // 1024} KB)")
    print(f"\n{len(fotos)} foto(s) salvas em '{saida}'.")


if __name__ == "__main__":
    main()
