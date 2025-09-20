import './Main.css'
import Header from '../header/Header.jsx'
import TextArea from './TextArea.jsx'
import Switch from '../assets/switch.png'
import SwitchToggle from "./SwitchToggle";

function Main() {
    return (
        <>
            {/*ADD HEADER*/}
            <Header/>

            {/*DIV FOR THE TITLE*/}
            <div class='title-text'>
                <h2>Tagebolos Dialect Translator</h2>
                <p>Isang plataporma upang maunawaan, maisalin, at mapanatili ang wikang Tagebolos.</p>
            </div>

            <div className="switch-container">
                <SwitchToggle />
            </div>
                
            {/*DIV FOR THE WHOLE PAGE*/}
            <div className='container'>

                {/*DIV FOR THE DROPDOWN AND BUTTON*/}
                <div className='dropdown'>
                    <h3>Tagalog</h3>

                    <button className='switch'>
                        <img src={Switch} alt="switch"/>
                    </button>

                    <h3>Tagebolos</h3>
                </div>

                {/*DIV FOR THE TEXT AREAS*/}
                <div className='translate'>
                    <TextArea
                        display="none"
                        label={"Tagalog"}
                        text="Enter text here...."/>
                        
                    <TextArea
                        display="block"
                        label={"Tagebolos"}
                        text="Translation will appear here"/>
                </div>

                {/*DIV FOR THE TRANSLATE BUTTON*/}
                <div className='translate-button'>
                    <button className='translatebtn'>Translate</button>
                </div>
            </div>
        </>
    );
}

export default Main;