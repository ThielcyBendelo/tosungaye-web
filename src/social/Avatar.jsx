export default function Avatar({ account, size = "w-10 h-10 text-base" }) {
  return account.avatar ? (
    <img src={account.avatar} alt="" className={`${size} shrink-0 rounded-full object-cover`} />
  ) : (
    <span className={`${size} shrink-0 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center`}>
      {account.name[0]}
    </span>
  );
}
