import { Link, NavLink } from "react-router-dom";
import { paths } from "../../../config/paths";
import type { Note, Tag } from "../../../types/api";
import InputField from "../../../components/shared/UI/form/input-field";
import { CiCalendar } from "react-icons/ci";

type NoteCardProps = {
  note: Note;
};

function NoteCard({ note }: NoteCardProps) {
  return (
    <NavLink
      to={paths.app.note.getHref(note.id)}
      className={({ isActive }) =>
        `
      rounded-xl p-4 flex flex-col gap-2 w-full
      bg-white shadow-sm transition
      ${isActive ? "ring-2 ring-[#677AE4]" : "hover:shadow-md"}
    `
      }
    >
      <input
        type="text"
        value={note.title}
        className="bg-transparent font-semibold text-lg outline-none"
      />
      <textarea
        value={note.content}
        rows={2}
        className="resize-none overflow-hidden text-ellipsis text-[10px] font-normal outline-none"
      />
      <div className="flex gap-2">
        {note.tagSet.slice(0, 2).map((tag) => (
          <div
            key={tag.id}
            className="bg-[#F7FBFF] text-[#677AE4] px-4 py-1 rounded-lg font-semibold"
          >
            {tag.tagName}
          </div>
        ))}

        {note.tagSet.length > 2 && (
          <div className="text-[#677AE4] bg-[#F7FBFF] px-2 py-1 rounded-lg font-semibold">
            +{note.tagSet.length - 2} more
          </div>
        )}
      </div>
      <div>
        <InputField icon={<CiCalendar size={16}/>} type="datetime" className="text-xs" value={"jan-02"} />
      </div>
    </NavLink>
  );
}

export default NoteCard;
