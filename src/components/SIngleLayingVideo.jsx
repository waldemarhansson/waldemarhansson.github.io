import BackgroundVideo from './BackgroundVideo';

const ellineaVideo = 'https://vz-4ed57984-317.b-cdn.net/e0af7a55-a172-48b8-9715-8b5ab51dc044/play_1080p.mp4';

const SingleLayingVideo = () => (
  <div className="laying-photogallery">
    <BackgroundVideo src={ellineaVideo} />
  </div>
);

export default SingleLayingVideo;
