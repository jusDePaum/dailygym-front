import type {ReactNode} from "react";

export default function DefaultTile(props: {children: ReactNode}) {
    return (
        <div className={"default-tile bg-background p-6 m-2 rounded-lg shadow-md"}>
            { props.children }
        </div>
    )
}