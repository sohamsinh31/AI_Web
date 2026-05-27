import { useTheme } from "../../Utils/Theme/ThemeProvider";

interface BtnProps {
    theme: any
    children: React.ReactNode,
    type: "button" | "submit" | "reset",
    style?: React.CSSProperties,
    onClick?: () => void
}

export const Button = (props: BtnProps) => {

    const mergedStyles: React.CSSProperties = {
        background: props.theme.gradiant,
        color: props.theme.text,
        padding: '10px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        ...props.style, // Merge with the styles provided in props
    };

    return <button onClick={props.onClick} type={props.type} style={mergedStyles}>{props.children}</button>
}