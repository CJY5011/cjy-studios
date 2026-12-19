# Generates every CJY STUDIOS logo asset from the master artwork (tools/logo-source.jpg).
#   assets/img/logo.png              navy monogram, transparent   (light backgrounds + CSS mask)
#   assets/img/logo-light.png        cream monogram, transparent  (dark backgrounds)
#   assets/img/favicon.svg           rounded navy tile, embedded PNG
#   favicon.ico                      16 / 32 / 48 multi-size icon
#   assets/img/apple-touch-icon.png  180px square
#   assets/img/icon-192.png, icon-512.png
#   assets/img/og-cover.png          1200x630 social share card
# Usage:  powershell -ExecutionPolicy Bypass -File tools/make-logo.ps1
param([string]$Source = (Join-Path $PSScriptRoot "logo-source.jpg"))

Add-Type -AssemblyName System.Drawing

$code = @'
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Text;
using System.IO;

public static class CjyLogo
{
    public static Color Navy  = Color.FromArgb(17, 32, 56);     // #112038, sampled from the artwork
    public static Color Cream = Color.FromArgb(245, 241, 231);  // #F5F1E7

    static float Lum(byte b, byte g, byte r) { return 0.299f * r + 0.587f * g + 0.114f * b; }

    // Pulls the monogram off the cream background and returns a trimmed, colourised ARGB cutout.
    public static Bitmap Cutout(string srcPath, Color color, int outWidth)
    {
        using (Bitmap raw = new Bitmap(srcPath))
        using (Bitmap src = new Bitmap(raw.Width, raw.Height, PixelFormat.Format32bppArgb))
        {
            using (Graphics g = Graphics.FromImage(src))
            {
                g.CompositingMode = CompositingMode.SourceCopy;
                g.DrawImage(raw, 0, 0, raw.Width, raw.Height);
            }
            int W = src.Width, H = src.Height;
            BitmapData d = src.LockBits(new Rectangle(0, 0, W, H), ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
            byte[] px = new byte[d.Stride * H];
            System.Runtime.InteropServices.Marshal.Copy(d.Scan0, px, 0, px.Length);
            int stride = d.Stride;
            src.UnlockBits(d);

            double sumBg = 0; int nBg = 0; double sumFg = 0; int nFg = 0;
            for (int y = 0; y < H; y++)
            {
                int row = y * stride;
                for (int x = 0; x < W; x++)
                {
                    int i = row + x * 4;
                    float l = Lum(px[i], px[i + 1], px[i + 2]);
                    if (x < 12 || y < 12 || x >= W - 12 || y >= H - 12) { sumBg += l; nBg++; }
                    if (l < 80) { sumFg += l; nFg++; }
                }
            }
            float bg = (float)(sumBg / nBg), fg = (float)(sumFg / nFg);

            byte[] alpha = new byte[W * H];
            int minX = W, minY = H, maxX = -1, maxY = -1;
            float lo = 0.10f, hi = 0.86f; // threshold JPEG noise, keep the anti-aliased edges
            for (int y = 0; y < H; y++)
            {
                int row = y * stride;
                for (int x = 0; x < W; x++)
                {
                    int i = row + x * 4;
                    float l = Lum(px[i], px[i + 1], px[i + 2]);
                    float a = (bg - l) / (bg - fg);
                    a = (a - lo) / (hi - lo);
                    if (a < 0f) a = 0f; if (a > 1f) a = 1f;
                    byte ab = (byte)Math.Round(a * 255f);
                    alpha[y * W + x] = ab;
                    if (ab > 128)
                    {
                        if (x < minX) minX = x; if (x > maxX) maxX = x;
                        if (y < minY) minY = y; if (y > maxY) maxY = y;
                    }
                }
            }
            int pad = 8;
            minX = Math.Max(0, minX - pad); minY = Math.Max(0, minY - pad);
            maxX = Math.Min(W - 1, maxX + pad); maxY = Math.Min(H - 1, maxY + pad);
            int cw = maxX - minX + 1, ch = maxY - minY + 1;

            using (Bitmap crop = new Bitmap(cw, ch, PixelFormat.Format32bppArgb))
            {
                BitmapData cd = crop.LockBits(new Rectangle(0, 0, cw, ch), ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);
                byte[] cp = new byte[cd.Stride * ch];
                for (int y = 0; y < ch; y++)
                {
                    int row = y * cd.Stride;
                    for (int x = 0; x < cw; x++)
                    {
                        int i = row + x * 4;
                        cp[i] = 255; cp[i + 1] = 255; cp[i + 2] = 255;
                        cp[i + 3] = alpha[(y + minY) * W + (x + minX)];
                    }
                }
                System.Runtime.InteropServices.Marshal.Copy(cp, 0, cd.Scan0, cp.Length);
                crop.UnlockBits(cd);

                int outH = (int)Math.Round((double)outWidth * ch / cw);
                using (Bitmap scaled = new Bitmap(outWidth, outH, PixelFormat.Format32bppArgb))
                {
                    using (Graphics g = Graphics.FromImage(scaled))
                    {
                        g.CompositingMode = CompositingMode.SourceCopy;
                        g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                        g.PixelOffsetMode = PixelOffsetMode.Half;
                        g.Clear(Color.Transparent);
                        using (ImageAttributes ia = new ImageAttributes())
                        {
                            ia.SetWrapMode(WrapMode.TileFlipXY);
                            g.DrawImage(crop, new Rectangle(0, 0, outWidth, outH), 0, 0, cw, ch, GraphicsUnit.Pixel, ia);
                        }
                    }
                    BitmapData sd = scaled.LockBits(new Rectangle(0, 0, outWidth, outH), ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
                    byte[] sp = new byte[sd.Stride * outH];
                    System.Runtime.InteropServices.Marshal.Copy(sd.Scan0, sp, 0, sp.Length);
                    for (int y = 0; y < outH; y++)
                    {
                        int row = y * sd.Stride;
                        for (int x = 0; x < outWidth; x++)
                        {
                            int i = row + x * 4;
                            sp[i] = color.B; sp[i + 1] = color.G; sp[i + 2] = color.R;
                        }
                    }
                    System.Runtime.InteropServices.Marshal.Copy(sp, 0, sd.Scan0, sp.Length);
                    scaled.UnlockBits(sd);
                    return new Bitmap(scaled);
                }
            }
        }
    }

    static GraphicsPath RoundedRect(RectangleF r, float radius)
    {
        float d = radius * 2f;
        GraphicsPath p = new GraphicsPath();
        p.AddArc(r.X, r.Y, d, d, 180, 90);
        p.AddArc(r.Right - d, r.Y, d, d, 270, 90);
        p.AddArc(r.Right - d, r.Bottom - d, d, d, 0, 90);
        p.AddArc(r.X, r.Bottom - d, d, d, 90, 90);
        p.CloseFigure();
        return p;
    }

    // Navy tile with the cream monogram. rounded = app-icon style; square = maskable / iOS.
    public static Bitmap RenderIcon(Bitmap monogram, int size, bool rounded, float logoFrac)
    {
        Bitmap bmp = new Bitmap(size, size, PixelFormat.Format32bppArgb);
        using (Graphics g = Graphics.FromImage(bmp))
        {
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;
            g.CompositingQuality = CompositingQuality.HighQuality;
            g.Clear(Color.Transparent);
            if (rounded)
            {
                using (GraphicsPath path = RoundedRect(new RectangleF(0, 0, size, size), size * 0.22f))
                using (SolidBrush b = new SolidBrush(Navy))
                {
                    g.FillPath(b, path);
                }
            }
            else
            {
                g.Clear(Navy);
            }
            float w = size * logoFrac;
            float h = w * monogram.Height / monogram.Width;
            g.DrawImage(monogram, new RectangleF((size - w) / 2f, (size - h) / 2f, w, h));
        }
        return bmp;
    }

    public static void WriteIco(string path, Bitmap[] images)
    {
        byte[][] pngs = new byte[images.Length][];
        for (int i = 0; i < images.Length; i++)
        {
            using (MemoryStream ms = new MemoryStream())
            {
                images[i].Save(ms, ImageFormat.Png);
                pngs[i] = ms.ToArray();
            }
        }
        using (FileStream fs = File.Create(path))
        using (BinaryWriter bw = new BinaryWriter(fs))
        {
            bw.Write((ushort)0); bw.Write((ushort)1); bw.Write((ushort)images.Length);
            int offset = 6 + 16 * images.Length;
            for (int i = 0; i < images.Length; i++)
            {
                int s = images[i].Width;
                bw.Write((byte)(s >= 256 ? 0 : s));
                bw.Write((byte)(s >= 256 ? 0 : s));
                bw.Write((byte)0); bw.Write((byte)0);
                bw.Write((ushort)1); bw.Write((ushort)32);
                bw.Write((uint)pngs[i].Length); bw.Write((uint)offset);
                offset += pngs[i].Length;
            }
            for (int i = 0; i < images.Length; i++) bw.Write(pngs[i]);
        }
    }

    // 1200x630 share card in the logo's own cream + navy palette.
    public static void MakeOg(Bitmap monogram, string path, string url)
    {
        int W = 1200, H = 630;
        using (Bitmap bmp = new Bitmap(W, H, PixelFormat.Format32bppArgb))
        using (Graphics g = Graphics.FromImage(bmp))
        {
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;
            g.TextRenderingHint = TextRenderingHint.AntiAlias;
            g.Clear(Cream);

            float lw = 390f, lh = lw * monogram.Height / monogram.Width;
            g.DrawImage(monogram, new RectangleF((W - lw) / 2f, 58f, lw, lh));

            StringFormat sf = new StringFormat();
            sf.Alignment = StringAlignment.Center;
            sf.LineAlignment = StringAlignment.Center;

            Color navySoft = Color.FromArgb(44, 58, 85);
            Color navyMute = Color.FromArgb(110, 108, 98);

            using (Font f1 = new Font("Georgia", 58f, FontStyle.Bold, GraphicsUnit.Pixel))
            using (SolidBrush b1 = new SolidBrush(Navy))
                g.DrawString("CJY STUDIOS", f1, b1, new RectangleF(0, 318, W, 70), sf);

            using (SolidBrush line = new SolidBrush(Color.FromArgb(150, 17, 32, 56)))
                g.FillRectangle(line, (W - 72) / 2f, 404f, 72f, 3f);

            using (Font f2 = new Font("Segoe UI", 26f, FontStyle.Regular, GraphicsUnit.Pixel))
            using (SolidBrush b2 = new SolidBrush(navySoft))
                g.DrawString("Free games for Android & PC  \u00B7  Useful apps too", f2, b2, new RectangleF(0, 424, W, 44), sf);

            using (Font f3 = new Font("Segoe UI", 21f, FontStyle.Regular, GraphicsUnit.Pixel))
            using (SolidBrush b3 = new SolidBrush(navyMute))
                g.DrawString(url, f3, b3, new RectangleF(0, 540, W, 36), sf);

            using (Font f4 = new Font("Georgia", 19f, FontStyle.Italic, GraphicsUnit.Pixel))
            using (SolidBrush b4 = new SolidBrush(navyMute))
                g.DrawString("Small studio. Complete games. Useful apps.", f4, b4, new RectangleF(0, 580, W, 30), sf);

            bmp.Save(path, ImageFormat.Png);
        }
    }
}
'@

if (-not ("CjyLogo" -as [type])) {
  Add-Type -TypeDefinition $code -ReferencedAssemblies System.Drawing
}

if (-not (Test-Path $Source)) { throw "Source artwork not found: $Source" }
$root = Split-Path $PSScriptRoot -Parent
$img = Join-Path $root "assets\img"
New-Item -ItemType Directory -Force -Path $img | Out-Null
$png = [System.Drawing.Imaging.ImageFormat]::Png

function Save-Png($bmp, $path) { $bmp.Save($path, $png); Write-Host ("  wrote {0} ({1} KB)" -f $path.Replace($root + "\", ""), [math]::Round((Get-Item $path).Length / 1KB, 1)) }

# --- Monogram cutouts -------------------------------------------------------
$navy  = [CjyLogo]::Cutout($Source, [CjyLogo]::Navy, 800)
$cream = [CjyLogo]::Cutout($Source, [CjyLogo]::Cream, 800)
Save-Png $navy  (Join-Path $img "logo.png")
Save-Png $cream (Join-Path $img "logo-light.png")
Write-Host ("  monogram aspect: {0:N3} : 1" -f ($navy.Width / $navy.Height))

# --- App icons --------------------------------------------------------------
$icoSizes = @(48, 32, 16)
$icoBitmaps = @()
foreach ($s in $icoSizes) { $icoBitmaps += [CjyLogo]::RenderIcon($cream, $s, $true, 0.84) }
[CjyLogo]::WriteIco((Join-Path $root "favicon.ico"), [System.Drawing.Bitmap[]]$icoBitmaps)
foreach ($b in $icoBitmaps) { $b.Dispose() }
Write-Host ("  wrote favicon.ico ({0} KB)" -f [math]::Round((Get-Item (Join-Path $root "favicon.ico")).Length / 1KB, 1))

foreach ($spec in @(@(192, $true, 0.80, "icon-192.png"), @(512, $false, 0.76, "icon-512.png"), @(180, $false, 0.78, "apple-touch-icon.png"))) {
  $tmp = [CjyLogo]::RenderIcon($cream, [int]$spec[0], [bool]$spec[1], [single]$spec[2])
  Save-Png $tmp (Join-Path $img $spec[3])
  $tmp.Dispose()
}

# favicon.svg = rounded navy tile with the monogram embedded as PNG
$svgIcon = [CjyLogo]::RenderIcon($cream, 128, $true, 0.82)
$ms = New-Object System.IO.MemoryStream
$svgIcon.Save($ms, $png); $svgIcon.Dispose()
$b64 = [Convert]::ToBase64String($ms.ToArray()); $ms.Dispose()
$svg = @"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="CJY STUDIOS">
  <image width="128" height="128" href="data:image/png;base64,$b64"/>
</svg>
"@
Set-Content -Path (Join-Path $img "favicon.svg") -Value $svg -Encoding ascii -NoNewline
Write-Host ("  wrote favicon.svg ({0} KB)" -f [math]::Round((Get-Item (Join-Path $img "favicon.svg")).Length / 1KB, 1))

# --- Social share card ------------------------------------------------------
[CjyLogo]::MakeOg($navy, (Join-Path $img "og-cover.png"), "cjystudios.netlify.app")
Write-Host ("  wrote assets\img\og-cover.png ({0} KB)" -f [math]::Round((Get-Item (Join-Path $img "og-cover.png")).Length / 1KB, 1))

$navy.Dispose(); $cream.Dispose()
Write-Host "Logo assets done."
