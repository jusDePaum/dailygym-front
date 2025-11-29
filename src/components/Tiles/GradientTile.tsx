import type {ReactNode} from "react";

export default function GradientTile(props: {children: ReactNode}) {
    return (
        <div className={"gradient-tile p-6 m-2 rounded-lg shadow-md flex flex-col gap-4 items-center justify-center bg-gradient-to-b from-blue-900 to-blue-700"}>
            { props.children }
        </div>
    )
}