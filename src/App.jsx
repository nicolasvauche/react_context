import { useUser, useCharacter } from "./context/GlobalContext";
import UsernameEditor from "./UsernameEditor";
import CharacterPicker from "./CharacterPicker";

export default function App() {
  const { user } = useUser();
  const { character } = useCharacter();

  return (
    <div style={{ fontFamily: "system-ui", padding: 16 }}>
      <h1>Bonjour, {user.name} !</h1>

      <p>
        Personnage sélectionné :{" "}
        {character ? `${character.name} (${character.klass})` : "aucun"}
      </p>

      <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
        <UsernameEditor />
        <CharacterPicker />
      </div>
    </div>
  );
}
