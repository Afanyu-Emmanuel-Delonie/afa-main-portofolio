import networkingImg from '../../assets/afa-3.png';
import LoginForm from './LoginForm.jsx';

export const metadata = {
  title: 'Sign In | Afanyu Emmanuel Dashboard',
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main aria-label="Dashboard login" className="relative min-h-dvh overflow-hidden border-t border-zinc-800 bg-[#18181B]">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/4 h-[28rem] w-[28rem] rounded-full bg-[#F59E0B]/10 blur-[120px] md:-right-16 md:h-[36rem] md:w-[36rem]" />
      <div aria-hidden="true" className="absolute inset-y-0 right-0 w-full md:w-2/3">
        <img
          src={networkingImg.src}
          alt=""
          className="h-full w-full scale-x-[-1] object-cover object-right opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#18181B] via-[#18181B]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#18181B] via-transparent to-[#18181B]" />
      </div>
      <LoginForm />
    </main>
  );
}
