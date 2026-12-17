import type {ReactNode} from 'react'
export function Card({children,className=''}:{children:ReactNode;className?:string}){return <section className={'panel '+className}>{children}</section>}
export function Progress({value,className='',label}:{value:number;className?:string;label?:string}){return <div className={'progress-track '+className} role="progressbar" aria-label={label??'Progress'} aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}><span style={{width:Math.min(100,Math.max(0,value))+'%'}}/></div>}
export function Badge({children,tone='green'}:{children:ReactNode;tone?:string}){return <span className={'badge badge-'+tone}>{children}</span>}
