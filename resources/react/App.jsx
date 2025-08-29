import React from 'react';
import AppDrawer from './Layouts/AppDrawer';
import Home from './Pages/Home';

const App = () => {
    return (
        <>
            <AppDrawer></AppDrawer>
            <main className='container'>
                <Home></Home>
            </main>
        </>
    );
};

export default App;
