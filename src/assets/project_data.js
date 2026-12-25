import my_go_cli_img from './projects/my-go-cli.png'
import my_go_cli_output_img from './projects/my-go-cli-output.png'

const Project_Data = [
    {
        p_no: 1,
        p_name: "Personal Go CLI",
        p_img: my_go_cli_img,
        p_img_hover: my_go_cli_output_img, // optional, same size as p_img
        p_img_alt: "Terminal running mygocli apply, with a menu for picking which skills to apply",
        p_desc: "A CLI I'm building for my own workflows.",
        p_link: "https://github.com/Davidvu1/my-go-cli",
        tech_stack: ["Go", "Cobra", "Huh"]
    },
]

export default Project_Data;
