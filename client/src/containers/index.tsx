import React from 'react';
import Header from './header';
import Timer from './timer';
import Menu from './menu';
import VideoElem from './videoElem';

const Container = () => {
    return(<div>
        <Header />
        <VideoElem/>
        <div className='flex spacing-4 h-full'>
            {/* <Menu/> */}
            <Timer/>
        </div>
    </div>);
}

export default Container;