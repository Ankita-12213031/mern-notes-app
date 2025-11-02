import { Link } from 'react-router-dom';

export default function Head() {
    const linkStyle = {
        textDecoration: 'none',
        color: '#7549ceff', 
    }

    const navStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px',
        position: 'relative'
    }

    const titleStyle = {
        fontSize: '3em',
        margin: 0
    }

    const logoContainerStyle = {
        position: 'absolute',
        left: '50%',
        transform: 'translateX(-50%)'
    }

    const actionStyle = {
        marginLeft: 'auto'
    }

    const buttonStyle = {
        padding: '8px 16px',
        cursor: 'pointer',
        backgroundColor: '#7549ceff',
        color: 'white',
        border: 'none',
        borderRadius: '4px'
    }

    return (
        <nav style={navStyle}>
            <div style={logoContainerStyle} className="logo">
                <Link to={'/'} style={linkStyle}>
                    <h2 style={titleStyle}>Mern Notes App</h2>
                </Link>
            </div>
            <div style={actionStyle} className="action">
                <button style={buttonStyle}>Login</button>
            </div>
        </nav>
    )
}
