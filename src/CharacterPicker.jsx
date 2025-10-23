import { useCharacter } from "./context/GlobalContext";

const CHARACTERS = [
  { id: 1, name: "Bravhilde Briseflamme", klass: "Guerrière" },
  { id: 2, name: "Archibald Fumebarbe", klass: "Mage" },
  { id: 3, name: "Lunéria Pluie-d’Argent", klass: "Rodeuse" },
];

export default function CharacterPicker() {
  const { character, selectCharacter, clearCharacter } = useCharacter();

  return (
    <div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {CHARACTERS.map((c) => (
          <button
            key={c.id}
            onClick={() => selectCharacter(c)}
            style={{
              padding: "6px 10px",
              border:
                character?.id === c.id ? "2px solid black" : "1px solid #ccc",
              cursor: "pointer",
              background: character?.id === c.id ? "#eee" : "white",
            }}
          >
            {c.name} — {c.klass}
          </button>
        ))}
        <button onClick={clearCharacter} style={{ marginLeft: "auto" }}>
          Effacer la sélection
        </button>
      </div>
    </div>
  );
}
