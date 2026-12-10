import building from '@/assets/kos003.jpg'

export default function Stats() {
  return (
    <section className="border-y border-line/80 bg-surface">
      <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_1fr_1.1fr_1.4fr] lg:gap-0 lg:py-0">
        <div className="lg:border-r lg:border-line/80 lg:py-14 lg:pr-10">
          <p className="text-[17px] font-semibold">Properti dalam portfolio</p>
          <p className="mt-2 text-[44px] font-bold leading-none tabular-nums tracking-tight">4</p>
          <p className="mt-4 text-[13px] text-ink-3">PT ARVESTA Portfolio SPV 001</p>
        </div>
        <div className="lg:py-14 lg:pl-10">
          <p className="text-[17px] font-semibold">Total kamar</p>
          <p className="mt-2 text-[44px] font-bold leading-none tabular-nums tracking-tight">70</p>
          <p className="mt-4 text-[13px] text-ink-3">Termasuk 16 kamar KOS004 setelah konversi</p>
        </div>
        <div className="relative hidden h-[300px] self-end lg:block">
          <img
            src={building}
            alt=""
            className="absolute inset-0 size-full object-cover object-top grayscale [mask-image:linear-gradient(to_bottom,black_55%,transparent),radial-gradient(ellipse_at_center,black_55%,transparent_75%)] [mask-composite:intersect]"
          />
        </div>
        <p className="text-[15.5px] leading-[1.75] text-ink-2 lg:pl-10 lg:text-right">
          SERA menghubungkan investor dengan properti kos-kosan melalui tokenisasi hak ekonomi per properti. Setiap pendapatan
          sewa, biaya, dan distribusi dicatat terpisah untuk setiap token series, sehingga informasi aset dapat ditelusuri dengan
          jelas.
        </p>
      </div>
    </section>
  )
}
