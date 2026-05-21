import { useId, forwardRef } from 'react'

const Input = forwardRef(function Input(
    {
        label,
        type = "text",
        className = "",
        ...props
    }, ref
) {
    const id = useId()
    return (
        <div className='w-full'>
             {label && <label className='block mb-1' htmlFor={id}>{label}</label>}
            <input
              type={type}
              className={`px-3 py-2 rounded-lg bg-white text-black outline-none ${className}`}
              ref={ref}
              {...props}
              id={id}
            />
        </div>
    )
})

export default Input
