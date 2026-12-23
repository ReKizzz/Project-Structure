
export const InputLabel = ({ name, required, requiredText = "(Required *)", htmlFor = name }: { name: string; required?: boolean; requiredText?: string; htmlFor?: string }) => {

    return(
        <label htmlFor={htmlFor} className="text-small">
            <span> {name} </span>
            {required && (
                <span className="required"> {requiredText} </span>
            )}
        </label>
    )
}