Write-Host "🚀 شروع ساخت فایل‌های JSX در پوشه‌های دینامیک..." -ForegroundColor Cyan

function MakeFolder($path) {
    $escapedPath = $path -replace '\[', '`[' -replace '\]', '`]'
    if (-Not (Test-Path $escapedPath)) {
        New-Item -Path $escapedPath -ItemType Directory -Force | Out-Null
    }
}

function MakeFile($path, $content) {
    $folder = Split-Path $path
    $escapedFolder = $folder -replace '\[', '`[' -replace '\]', '`]'
    $escapedPath = $path -replace '\[', '`[' -replace '\]', '`]'
    if (-Not (Test-Path $escapedFolder)) {
        New-Item -Path $escapedFolder -ItemType Directory -Force | Out-Null
    }
    $content | Out-File -FilePath $escapedPath -Encoding UTF8 -Force
}

# -------------------------------
# ساخت پوشه‌های دینامیک
# -------------------------------
MakeFolder "app\products\[slug]"
MakeFolder "app\admin\products\[id]"
MakeFolder "app\admin\packaging\[id]"
MakeFolder "app\admin\qualities\[id]"

Write-Host "📁 پوشه‌های دینامیک ساخته شدند" -ForegroundColor Green

# -------------------------------
# ساخت فایل JSX داخل پوشه‌ها
# -------------------------------

MakeFile "app\products\[slug]\page.jsx" @"
import products from '@/lib/products.json';

export default function ProductDetailPage({ params }) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return <h1>محصول یافت نشد</h1>;
  return (
    <main className='p-10'>
      <h1 className='text-2xl font-bold mb-4'>{product.title}</h1>
      <p>شناسه: {product.id}</p>
    </main>
  );
}
"@

MakeFile "app\admin\products\[id]\page.jsx" @"
'use client';
import products from '@/lib/products.json';
import EditProductForm from '@/components/forms/EditProductForm';

export default function EditProductPage({ params }) {
  const productId = Number(params.id);
  const product = products.find((p) => p.id === productId);
  async function handleSubmit(data) {
    await fetch('/api/products', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: productId, ...data }),
    });
    alert('تغییرات ذخیره شد');
  }
  return (
    <main className='p-10'>
      <h1 className='text-xl font-bold mb-4'>ویرایش محصول</h1>
      <EditProductForm product={product} onSubmit={handleSubmit} />
    </main>
  );
}
"@

MakeFile "app\admin\packaging\[id]\page.jsx" @"
export default function EditPackaging({ params }) {
  return (
    <main className='p-10'>
      <h1 className='text-xl font-bold mb-4'>ویرایش بسته‌بندی: {params.id}</h1>
    </main>
  );
}
"@

MakeFile "app\admin\qualities\[id]\page.jsx" @"
export default function EditQuality({ params }) {
  return (
    <main className='p-10'>
      <h1 className='text-xl font-bold mb-4'>ویرایش کیفیت: {params.id}</h1>
    </main>
  );
}
"@

Write-Host "🎉 تمام فایل‌های JSX با موفقیت ساخته شدند!" -ForegroundColor Cyan