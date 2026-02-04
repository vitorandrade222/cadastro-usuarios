import { Title } from './styles'
import PropTypes from 'prop-types'


function DefaultTitle({ children, theme, ...props }) {
    return (
        <Title {...props} theme={theme}> {children} </Title>
    )
}

DefaultTitle.PropTypes = {
    children: PropTypes.node.isRequired,
    theme: PropTypes.string
}


export default DefaultTitle