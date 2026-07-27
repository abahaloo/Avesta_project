<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
  xmlns:xsl="http://www.w3.org/1999/XSL/Transform">

  <xsl:template match="/">
    <html lang="fa">
      <head>
        <meta charset="UTF-8"/>
        <title>AVESTA RSS Feed</title>

        <style>
          @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;600;700&display=swap');

          :root {
            --gold: #d4af37;
            --gold-soft: #e8d7a8;
            --black: #0d0d0d;
            --white: #ffffff;
            --paper: #fdfcf9;
          }

          body {
            font-family: 'Vazirmatn', sans-serif;
            margin: 40px;
            direction: rtl;
            background-color: var(--paper);
            color: #333;
          }

          /* 🔱 Brand Signature Header */
          .brand-header {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 25px;
          }

          .brand-dot {
            width: 14px;
            height: 14px;
            background-color: var(--gold);
            border-radius: 50%;
          }

          .brand-title {
            font-size: 28px;
            font-weight: 700;
            color: var(--gold);
            letter-spacing: -0.5px;
          }

          .brand-line {
            height: 2px;
            background: linear-gradient(to left, var(--gold), transparent);
            margin-top: 6px;
            margin-bottom: 25px;
          }

          /* 📦 Item Card */
          .item {
            margin: 20px 0;
            padding: 20px;
            border: 1px solid #e0dcd5;
            border-radius: 10px;
            background-color: var(--white);
            box-shadow: 0 2px 6px rgba(0,0,0,0.05);
          }

          .item a {
            color: var(--gold);
            text-decoration: none;
            font-weight: 600;
            font-size: 1.1em;
          }

          .item a:hover {
            text-decoration: underline;
          }

          .desc {
            margin-top: 8px;
            font-size: 0.95em;
            color: #555;
          }

          .date {
            margin-top: 6px;
            font-size: 0.85em;
            color: #999;
          }

          /* 🌙 DARK MODE */
          @media (prefers-color-scheme: dark) {
            body {
              background-color: var(--black);
              color: #e6e6e6;
            }

            .brand-title {
              color: var(--gold);
            }

            .brand-line {
              background: linear-gradient(to left, var(--gold), transparent);
            }

            .item {
              background-color: #1a1a1a;
              border-color: #333;
              box-shadow: none;
            }

            .item a {
              color: var(--gold);
            }

            .desc {
              color: #ccc;
            }

            .date {
              color: #888;
            }
          }

          /* ⚡ HIGH-CONTRAST MODE */
          @media (prefers-contrast: more) {
            body {
              background-color: #000;
              color: #fff;
            }

            .brand-title {
              color: #fff;
            }

            .brand-dot {
              background-color: #fff;
            }

            .brand-line {
              background: #fff;
            }

            .item {
              background-color: #000;
              border: 2px solid #fff;
              box-shadow: none;
            }

            .item a {
              color: #fff;
              font-weight: 700;
            }

            .desc {
              color: #fff;
            }

            .date {
              color: #ccc;
            }
          }

          /* 🖨 MONOCHROME MODE */
          @media print {
            body {
              background-color: #fff !important;
              color: #000 !important;
            }

            .brand-title {
              color: #000 !important;
            }

            .brand-dot {
              background-color: #000 !important;}

            .brand-line {
              background: #000 !important;
            }

            .item {
              background-color: #fff !important;
              border: 1px solid #000 !important;
              box-shadow: none !important;
            }

            .item a {
              color: #000 !important;
            }

            .desc,
            .date {
              color: #000 !important;
            }
          }
        </style>
      </head>

      <body>

        <!-- 🔱 Brand Signature Header -->
        <div class="brand-header">
          <div class="brand-dot"></div>
          <div class="brand-title">AVESTA</div>
        </div>
        <div class="brand-line"></div>

        <!-- RSS Items -->
        <xsl:for-each select="rss/channel/item">
          <div class="item">
            <a href="{link}">
              <xsl:value-of select="title"/>
            </a>

            <div class="desc">
              <xsl:value-of select="description"/>
            </div>

            <div class="date">
              <xsl:value-of select="pubDate"/>
            </div>
          </div>
        </xsl:for-each>

      </body>
    </html>
  </xsl:template>

</xsl:stylesheet>