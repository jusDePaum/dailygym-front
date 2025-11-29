export default function Link(props: { img: string, label: string }) {

    return (
        <div className={"flex"}>
            <img src={props.img} alt={props.label}></img>
            <h3 className={"text-background "}>{props.label}</h3> {/* TODO: Needs to add the link support (check the React Router) */}
        </div>
    )
}