export default function FollowButton({ id, social, className = "" }) {
  const status = social.follows[id];
  const label = status === "following" ? "Abonné(e)" : status === "requested" ? "Demande envoyée" : "Suivre";
  return (
    <button type="button" onClick={() => social.toggleFollow(id)} className={`min-h-9 px-4 rounded-xl text-xs font-bold ${status ? "bg-neutral-100" : "bg-neutral-900 text-surface"} ${className}`}>
      {label}
    </button>
  );
}
