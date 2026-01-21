import { FiPlus } from "react-icons/fi";
import { useNotes } from "../api/get-notes";
import NoteCard from "./note-card";
import { useState } from "react";
import { Drawer } from "../../../components/shared/UI/Drawer2";
import { CreateNote } from "./create-note";

function NoteList() {
  const notesQuery = useNotes();
  const [isOpen, setIsopen] = useState(false);
  
  return (
    <div className="flex flex-col gap-10 h-full">
      <div onClick={()=>setIsopen(true)} className="flex items-center justify-start gap-2 py-4 px-2 text-sm rounded-lg bg-gray-100">
        <FiPlus size={20}/>
        Add new note
      </div>
      <div className="flex flex-col gap-4">
        {notesQuery.data?.map((note) => (
          <NoteCard {...note} />
        ))}
      </div>
      <CreateNote isOpen={isOpen} onClose={()=>setIsopen(false)}/>
    </div>
  );
}

export default NoteList;