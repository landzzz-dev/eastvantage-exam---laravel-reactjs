import Icon from '@mdi/react';
import { mdiLogout } from '@mdi/js';

const AppDrawer = () => {
    return (
        <div style={{
            height: "64px",
            backgroundColor: "#1976D2",
            top: 0,
            left: 0,
            position: "sticky",
            alignContent: "center"
        }}>
            <header className='container' style={{display: "flex", justifyContent: "space-between"}}>
                <div style={{fontSize: "1.5em", color: "white"}}>S30 Laravel + ReactJS Test 2022.04</div>
                {/* <div>
                    <Icon path={mdiLogout} color={"white"} size={1}></Icon>
                </div> */}
            </header>
        </div>
    );
};

export default AppDrawer;
