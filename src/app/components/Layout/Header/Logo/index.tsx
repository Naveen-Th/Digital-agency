import Link from 'next/link'
import Image from 'next/image'

const Logo: React.FC = () => {
  return (
    <Link href='/' className='flex items-center'>
      <Image
        src='/images/Branding.png'
        alt='Brand Logo'
        width={150}
        height={40}
        className='h-auto'
      />
    </Link>
  )
}

export default Logo
