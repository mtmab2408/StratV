const backgrounds = [
    // { src:require('../assets/background_images/black.png') },
    { src:require('../assets/background_images/astra.png') },
    { src:require('../assets/background_images/breach.png') },
    { src:require('../assets/background_images/brimstone.png') },
    { src:require('../assets/background_images/chamber.png') },
    { src:require('../assets/background_images/cypher.png') },
    { src:require('../assets/background_images/fade.png') },
    { src:require('../assets/background_images/jett.png') },
    { src:require('../assets/background_images/kayo.png') },
    { src:require('../assets/background_images/killjoy.png') },
    { src:require('../assets/background_images/neon.png') },
    { src:require('../assets/background_images/omen.png') },
    { src:require('../assets/background_images/phoenix.png') },
    { src:require('../assets/background_images/raze.png') },
    { src:require('../assets/background_images/reyna.png') },
    { src:require('../assets/background_images/sage.png') },
    { src:require('../assets/background_images/skye.png') },
    { src:require('../assets/background_images/sova.png') },
    { src:require('../assets/background_images/viper.png') },
    { src:require('../assets/background_images/yoru.png') },
]

let background;
background = backgrounds[Math.floor(Math.random() * backgrounds.length)];
// background = backgrounds[0];


export default background;