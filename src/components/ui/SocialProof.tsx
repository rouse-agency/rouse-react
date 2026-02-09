export default function SocialProof() {
  return (
    <div className="social-proof">
      <div className="social-proof__avatars">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/icons/avatar-1-2f67e1.png" alt="" className="social-proof__avatar" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/icons/avatar-2-4d1f75.png" alt="" className="social-proof__avatar" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/icons/avatar-3-17a7ae.png" alt="" className="social-proof__avatar" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/icons/avatar-4-4d1f75.png" alt="" className="social-proof__avatar" />
      </div>
      <span className="social-proof__text">Zaufało nam już 20+ klientów</span>
    </div>
  );
}
