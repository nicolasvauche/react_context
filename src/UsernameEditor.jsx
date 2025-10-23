import { useUser } from "./context/GlobalContext";

export default function UsernameEditor() {
  const { user, setUserName } = useUser();

  return (
    <label style={{ display: "grid", gap: 6 }}>
      Ton nom
      <input
        type="text"
        value={user.name}
        placeholder="Entre ton nom"
        onChange={(e) => setUserName(e.target.value)}
      />
    </label>
  );
}
