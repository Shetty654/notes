import { FiPlus } from "react-icons/fi";
import { useNotes } from "../api/get-notes";
import NoteCard from "./note-card";
import { useState } from "react";
import { Drawer } from "../../../components/shared/UI/Drawer2";
import { CreateNote } from "./create-note";
import InputField from "../../../components/shared/UI/form/input-field";
import { CiSearch } from "react-icons/ci";


function NoteList() {
  const notesQuery = useNotes();
  const [isOpen, setIsopen] = useState(false);
  
  return (
    <div className="flex flex-col gap-2 h-full p-4 rounded-lg shadow-md">
      <div className="flex gap-2">
        <div className="flex-3 border border-gray-300 rounded-lg p-2">
          <InputField type="search" icon={<CiSearch size={20}/>} placeholder="Search notes..." className="rounded-lg outline outline-[#7259B6]" name="" id=""/>
        </div>
      <div onClick={()=>setIsopen(true)} className="rounded-lg p-2 flex flex-1 items-center gap-2 text-white bg-gradient-to-r from-[#677AE4] to-[#7257B3]">
        <FiPlus size={20}/>
        New Note
      </div>
      </div>
      
      <div className="flex flex-col gap-4 mt-2">
        {notesQuery.data?.map((note) => (
          <NoteCard note={note} />
        ))}
      </div>
      <CreateNote isOpen={isOpen} onClose={()=>setIsopen(false)}/>
    </div>
  );
}

export default NoteList;