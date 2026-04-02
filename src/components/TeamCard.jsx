function TeamCard({ name, role, image }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6 text-center w-72">
      <img
        src={image}
        alt={name}
        className="w-28 h-28 rounded-full mx-auto mb-4"
      />

      <h2 className="text-xl font-bold">{name}</h2>
      <p className="text-slate-500">{role}</p>
    </div>
  );
}

export default TeamCard;