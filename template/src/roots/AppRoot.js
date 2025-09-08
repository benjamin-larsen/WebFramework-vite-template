import { v } from 'webframework'
import HelloWorld from '../components/HelloWorld.js'

export default {
    render() {
        return [
            v("div",
                v("a", { href: "https://vite.dev", target: "_blank" },
                    v("img", { src: "/vite.svg", class: "logo", alt: "Vite logo" })
                ),
                v("a", { href: "https://github.com/benjamin-larsen/WebFramework", target: "_blank" },
                    v("img", { src: new URL('../assets/javascript.svg', import.meta.url).href, class: "logo vanilla", alt: "JavaScript logo" })
                )
            ),
            v(HelloWorld, { msg: "Vite + WebFramework" })
        ]
    }
}