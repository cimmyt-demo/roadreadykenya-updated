import {useEffect,useRef,type ReactNode} from 'react'
import {X} from 'lucide-react'
import {Button} from './ui/button'
export function Modal({title,children,onClose}:{title:string;children:ReactNode;onClose:()=>void}){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{const d=ref.current;if(d&&!d.open)d.showModal();return()=>{if(d?.open)d.close()}},[])
 return <dialog ref={ref} className="modal" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===ref.current)onClose()}}><div className="modal-body"><div className="modal-heading"><h2>{title}</h2><Button variant="ghost" size="icon" onClick={onClose} aria-label="Close"><X/></Button></div>{children}</div></dialog>
}
