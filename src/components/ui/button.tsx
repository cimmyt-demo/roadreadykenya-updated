import * as React from 'react'
import {Slot} from '@radix-ui/react-slot'
import {cva,type VariantProps} from 'class-variance-authority'
import {clsx} from 'clsx'
import {twMerge} from 'tailwind-merge'
export const cn=(...a:Parameters<typeof clsx>)=>twMerge(clsx(...a))
const variants=cva('btn',{variants:{variant:{default:'btn-primary',outline:'btn-outline',secondary:'btn-secondary',ghost:'btn-ghost',danger:'btn-danger'},size:{default:'',sm:'btn-sm',lg:'btn-lg',icon:'btn-icon'}},defaultVariants:{variant:'default',size:'default'}})
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>,VariantProps<typeof variants>{asChild?:boolean}
export const Button=React.forwardRef<HTMLButtonElement,ButtonProps>(({className,variant,size,asChild=false,...props},ref)=>{const C=asChild?Slot:'button';return <C ref={ref} className={cn(variants({variant,size,className}))} {...props}/>})
Button.displayName='Button'
