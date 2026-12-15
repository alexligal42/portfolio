import Image from 'next/image'

export default function SiteLoader() {
  return (
    <div className="site-loader" aria-hidden="true">
      <Image src="/monogram.svg" alt="" width={140} height={40} className="site-loader-mark" />
    </div>
  )
}
