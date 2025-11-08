
import { CartProvider } from './context/CartContext.jsx'; // Note: Renamed to .jsx

import Home from './page/Home.jsx';


const App = () => {
    return (
        <CartProvider>
            {/* Layout (containing Header and Routes) is now safely INSIDE the provider */}
            <Home /> 
        </CartProvider>
    );
};

export default App;