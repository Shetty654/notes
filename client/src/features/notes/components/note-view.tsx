import { PiPlus } from "react-icons/pi";
import Spinner from "../../../components/shared/UI/spinner/spinner";
import type { Note } from "../../../types/api";
import { useNote } from "../api/get-note";
import { BsThreeDots } from "react-icons/bs";
import { useEffect, useState, type KeyboardEvent, type ChangeEvent, useRef, type SyntheticEvent, type ReactNode, type FormEvent } from "react";
import { IoIosClose } from "react-icons/io";
import { type Tag } from "../../../types/api"
import { AiOutlineFontSize } from "react-icons/ai";
import { RxFontStyle } from "react-icons/rx";
import { MdFormatItalic } from "react-icons/md";
import { VscBold } from "react-icons/vsc";
import { CiImageOn, CiUser } from "react-icons/ci";
import Button from "../../../components/shared/UI/Button";
import InputField from "../../../components/shared/UI/form/input-field";
import { CiUndo } from "react-icons/ci";
import { CiRedo } from "react-icons/ci";
import { HiUnderline } from "react-icons/hi2";
import { CiTextAlignCenter } from "react-icons/ci";
import { CiTextAlignRight } from "react-icons/ci";
import { CiTextAlignLeft } from "react-icons/ci";
import { LuArrowBigLeft, LuUser } from "react-icons/lu";

import { useAddTag } from "../api/add-tag";
import { CiCalendar } from "react-icons/ci";

interface NoteViewProps {
  noteId: string;
}

type ToolBarItem = {
  "name": string,
  "icon": React.ReactNode
}

type FileWithPreview = {
  file: File;
  preview: string;
}

const toolBarGroups = {
  groups: {
    action: [
      { name: 'undo', icon: <CiUndo /> },
      { name: 'redo', icon: <CiRedo /> },
    ],
    textStyle: [
      { name: 'bold', icon: <VscBold /> },
      { name: 'italic', icon: <MdFormatItalic /> },
      { name: 'under-line', icon: <HiUnderline /> },
    ],
    textFormat: [
      { name: 'font-style', icon: <RxFontStyle /> },
      { name: 'font-size', icon: <AiOutlineFontSize /> },
    ],
    alignment: [
      { name: 'justifyLeft', icon: <CiTextAlignLeft /> },
      { name: 'justifyCenter', icon: <CiTextAlignCenter /> },
      { name: 'justifyRight', icon: <CiTextAlignRight /> },
    ],
    media: [
      { name: 'image', icon: <CiImageOn /> }
    ]
  }
}

const formatDate = new Intl.DateTimeFormat("en-US", {
  timeStyle: "medium",
  dateStyle: "medium"
});

function NoteView({ noteId }: NoteViewProps) {
  const noteQuery = useNote(noteId);
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [newTagName, setNewTagName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<FileWithPreview[]>();
  const contentEditableRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<string[]>([]);
  const currentIndexRef = useRef(-1);

  if (noteQuery.isLoading) {
    return <Spinner />
  }
  
  const note = noteQuery?.data;

  function handleRemoveTag(tagToRemove: Tag) {
    const filteredTags = tags.filter((tag) => {
      if (tag.id && tagToRemove.id) {
        return tag.id !== tagToRemove.id;
      }
      return tag.tagName !== tagToRemove.tagName;
    });
  }

  function handleTagInputChange(event: ChangeEvent<HTMLInputElement>): void {
    setNewTagName(event.target.value);
  }

  const addTagMutation = useAddTag({
    mutationConfig: {
      onSuccess: () => {
        setNewTagName("");
        setIsAddingTag(false);
      },
    },
  });

  function addTag() {
    if (!newTagName.trim()) return;
    
    addTagMutation.mutate({
      tagName: newTagName,
      noteId: noteId,  
    });
  }

  function handleTagInputKeyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.key == 'Enter') {
      addTag();
    } else if (event.key == 'Escape') {
      setNewTagName("");
      setIsAddingTag(false);
    }
  }

  function handleToolClick(name: string): void {
    switch (name) {
      case 'image':
        fileInputRef.current?.click();
        break;
        case 'bold': {
          const selection = window.getSelection();
          if (!selection || selection.rangeCount === 0) break;
        
          const range = selection.getRangeAt(0);
          if (range.collapsed) break;
        
          const fragment = range.extractContents();
          const bold = document.createElement('b');
          bold.appendChild(fragment);
          range.insertNode(bold);
        
          const textNode = document.createTextNode('\u200B'); 
          bold.after(textNode);

          const newRange = document.createRange();
          newRange.setStartAfter(textNode);
          newRange.collapse(true);
          selection.removeAllRanges();
          selection.addRange(newRange);
          break;
        }
          
      case 'under-line':
        contentEditableRef.current?.focus();
        document.execCommand('underline', false);
        break;
      case 'italic':
        contentEditableRef.current?.focus();
        document.execCommand('italic', false);
        break;
      case 'undo':
        contentEditableRef.current?.focus();
        history_undo();
        break;
      case 'redo':
        contentEditableRef.current?.focus();
        history_redo();
        break;
      case 'justifyCenter':
        contentEditableRef.current?.focus();
        document.execCommand('justifyCenter', false);
        break;
      case 'justifyLeft':
        contentEditableRef.current?.focus();
        document.execCommand('justifyLeft', false);
        break;
      case 'justifyRight':
        contentEditableRef.current?.focus();
        document.execCommand('justifyRight', false);
        break;
    }
  }

  const onSelectFiles = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) {
      setSelectedFiles(undefined)
      return
    }
    let filesWithPreview = Array.from(e.target.files).map(file => {
      return { "file": file, "preview": URL.createObjectURL(file) };
    });

    setSelectedFiles(filesWithPreview);
  }

  const history_undo = () => {
    if (currentIndexRef.current < 0) return;
    currentIndexRef.current -= 1;
    if (contentEditableRef.current) {
      contentEditableRef.current.innerHTML = currentIndexRef.current === -1 
      ? '' 
      : historyRef.current[currentIndexRef.current];
    }
  };

  const history_redo = () => {
    if(currentIndexRef.current>=historyRef.current.length-1){
      return;
    }
    currentIndexRef.current += 1;
    if (contentEditableRef.current) {
      contentEditableRef.current.innerHTML = historyRef.current[currentIndexRef.current];
    }
  }

  const save_history = () => {
    const curr_editor = contentEditableRef.current?.innerHTML;
    if (!curr_editor) return;
  
    if (curr_editor !== historyRef.current[historyRef.current.length - 1]) {
      historyRef.current.push(curr_editor);
      currentIndexRef.current += 1;
    }
    console.log('$', historyRef.current);
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if(e.ctrlKey && e.key==='z'){
      e.preventDefault();
      history_undo();
      console.log('undo');
    }
    if(e.ctrlKey && e.key==='y'){
      e.preventDefault();
      history_redo();
      console.log('redo');
    }
  }

  function handleInput(event: FormEvent<HTMLDivElement>): void {
    // console.log(history);
    save_history();
    console.log(history);
  }

  const tags = noteQuery.data?.tagSet || [];

  return (
    <div className="flex flex-col h-full gap-6">
      <div className="flex justify-between items-center p-4">
        <h1 className="text-xl font-semibold">{note?.title}</h1>
        <BsThreeDots className="cursor-pointer" />
      </div>
      <div className="flex flex-col gap-2 p-4 flex-1">
        <div className="flex border-y border-gray-300 py-6">
        <InputField icon={<LuUser size={20}/>} label="Created By" name="createdBy" readOnly value="user">
        </InputField>
        <InputField icon={<CiCalendar size={20} />} label="Created At" name="createdAt" readOnly value={note?.createdAt ? formatDate.format(new Date(note.createdAt)) : "—"}></InputField>
        </div>
        
        <div className="flex gap-2">
          {tags.map((tag) => (
            <div className="p-2 flex py-2 px-1 rounded-sm justify-center items-center gap-1 bg-[#E8E8F7]">
              <small className="text-[#6779E3] font-semibold">{tag.tagName}</small>
              <IoIosClose onClick={() => handleRemoveTag(tag)} />
            </div>))}{
            isAddingTag && <div className="">
              <input type="text"
                className="px-1 py-2 cursor-pointer rounded-sm outline-2 outline-[#7c8cea]"
                placeholder="Tag name.."
                onChange={handleTagInputChange}
                onKeyDown={handleTagInputKeyDown}
                onBlur={addTag}
              />
            </div>}{
            !isAddingTag && tags.length < 5 && <div className="flex gap-2 text-gray-500 items-center py-2 px-1 rounded-sm  border-2 border-gray-300 border-dashed " onClick={() => setIsAddingTag(true)}>
              <PiPlus opacity={40}/>
              Add tag
            </div>}
        </div>
        <div className="flex gap-2 border-y border-gray-300 py-6">
          {Object.entries(toolBarGroups.groups).map(([groupName, tools]) => (
            <div key={groupName} className="flex gap-1 border-gray-300 border-r pr-2 last:border-r-0">
              {tools.map((tool) => (
                <Button
                  key={tool.name}
                  variant="secondary"
                  icon={tool.icon}
                  onClick={() => handleToolClick(tool.name)}
                  className="p-2"
                />
              ))}
            </div>
          ))}
        </div>
        <input type="file" ref={fileInputRef} className="hidden" name="browse" multiple accept="image/png, image/jpeg" onChange={onSelectFiles} />
        <div  ref={contentEditableRef} onInput={handleInput} onKeyDown={handleKeyDown} contentEditable={true} className="p-2 mt-1 min-h-[300px] rounded-md focus:outline-2 outline-[#7c8cea] focus:bg-[#f7fbff]">
          {selectedFiles &&
            selectedFiles.map((obj) => {
              return (
                <img className="flex-1 w-24 h-24 object-contain" src={obj.preview} />
              )
            })}
        </div>
      </div>
    </div>
  );
}



export default NoteView;
