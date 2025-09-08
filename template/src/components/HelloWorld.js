import { v, ref } from 'webframework'

export default {
    onCreated() {
        this.count = ref(0)
    },

    render(props) {
        return [
            v("div", props.msg),
            v("div", { class: "card" },
                v("button", { type: "button", onclick: () => {this.count.value++} }, `count is ${this.count.value}`)
            )
        ]
    }
}