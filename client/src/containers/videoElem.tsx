import * as React from 'react';

export interface IVideoElemProps {
}

const VideoElem = (props: IVideoElemProps) => {
  return (
    <div>
      <video src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4">
      </video>
    </div>
  );
}

export default VideoElem;