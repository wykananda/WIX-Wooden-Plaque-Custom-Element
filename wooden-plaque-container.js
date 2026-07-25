class WoodenPlaqueContainer extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const plaqueText = this.getAttribute('text') || 'Text goes here using the "text" attribute.';
        const backgroundColor = this.getAttribute('background-color') || '#ffffff00';
        const backgroundUrl = this.getAttribute('background-url') || 'https://static.wixstatic.com/media/185199_b117ab83151744cfa98fa49c1eef4725~mv2.webp';
        const color = this.getAttribute('color') || '#333';
        const fontSize = this.getAttribute('font-size') || '3.5cqw'; /* 3.5% of the container's width */
        const fontWeight = this.getAttribute('font-weight') || 'normal';
        const fontFamily = this.getAttribute('font-family') || 'avenir next, avenir, segoe ui, helvetica neue, helvetica, Cantarell, Ubuntu, roboto, noto, arial, sans-serif';
        const textAlign = this.getAttribute('text-align') || 'left';
        const textShadow = this.getAttribute('text-shadow') || '1px 1px 1px rgba(255, 255, 255, 0.8), -1px -1px 1px rgba(0, 0, 0, 0.4)';
        const padding = this.getAttribute('padding') || '10%';
        const lineHeight = this.getAttribute('line-height') || 'auto';
        const backgroundFilter = this.getAttribute('filter') || 'grayscale(70%) opacity(40%)';
        const content = `
            <style>
               /* The Wooden Plaque Container */
                .wooden-plaque {
                    /* Establish a containment context for both inline and block sizes */
                    container-type: inline-size;
                  
                    flex: 1;
                  
                    position: relative;
                    width: 100%;
                    height: 100%;
                    border-radius: 4px 6px 5px 3px; /* Slightly irregular to look handmade */

                    background-color: ${backgroundColor}; /* Old-fashioned paper color */
                    
        
                    /* Beveling effects, chiseled edges, and drop shadow */
                    box-shadow: 
                        inset 1px 2px 2px rgba(255, 255, 255, 0.4),   /* Top highlight */
                        inset -1px -2px 4px rgba(0, 0, 0, 0.5),       /* Inner bottom shadow */
                        0 12px 24px rgba(0, 0, 0, 0.15),              /* Soft environment shadow */
                        0 4px 6px rgba(0, 0, 0, 0.1);
                    
                    display: flex;
                    justify-content: center;
                    align-items: center;                   
                    box-sizing: border-box;
                    overflow: hidden; /* Keeps the pseudo-element contained */
                }
        
                /* Create a dedicated background layer */
                .wooden-plaque::before {
                  content: "";
                  position: absolute;
                  top: 0;
                  left: 0;
                  width: 100%;
                  height: 100%;
                  z-index: 0; /* Keeps it behind text/bolts */
        
                  background: url('${backgroundUrl}');
                  background-size: cover;
                  background-position: center;
        
                  /* Boost the brightness past 100% */
                  filter: ${backgroundFilter}; 
        
                  /* OR you can use opacity if you want the body background color to bleed through:
                  filter: opacity(0.7); */
                }
        
                /* General Bolt Base (Rust Leakage Stains) */
                .bolt {
                    position: absolute;
                    width: 3.0%;
                    min-width: 12px;
                    max-width: 28px;
                    aspect-ratio: 1;
                    border-radius: 50%;
                    
                    /* The deep rust stain bleeding out into the wood grain */
                    box-shadow: 0 0 18px 10px rgba(100, 45, 10, 0.5);
                    background: radial-gradient(circle at 35% 35%, #5c544d 0%, #362e28 40%, #1c1612 100%);
                    
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }
        
                /* The actual forged, irregular metal bolt head */
                .bolt::after {
                    content: '';
                    width: 90%;
                    height: 90%;
                    border-radius: 43% 57% 46% 54%; /* Irregular forge shape */
                    background: 
                        radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15) 0%, transparent 50%),
                        repeating-radial-gradient(circle, #784726 0px, #422612 4px, #241407 8px);
                    box-shadow: 
                        inset 1px 1px 2px rgba(255,255,255,0.2),
                        2px 3px 5px rgba(0, 0, 0, 0.6); /* Cast shadow onto the wood */
                    transform: rotate(var(--r, 0deg)); /* Randomizes bolt rotation */
                }
        
                /* Bolt Positioning and unique rotations for realism */
                .top-left     { top: 5%; left: 5%; --r: 35deg; }
                .bottom-left  { bottom: 5%; left: 5%; --r: 145deg; }
                .top-right    { top: 5%; right: 5%; --r: 220deg; }
                .bottom-right { bottom: 5%; right: 5%; --r: 75deg; }
        
                /* Dynamic Text Layer inside the plaque */
                .plaque-content {
                    z-index: 1;
                    /* pointer-events: none;
                    max-width: 80%;
                    letter-spacing: 1px; */

                    color: ${color}; /* Dark brown rustic text */
                    font-family: ${fontFamily};
                    font-weight: ${fontWeight};
                    font-size: ${fontSize};
                    text-align: ${textAlign};
                    text-shadow: ${textShadow};
                    padding: ${padding};
                    line-height: ${lineHeight};
                }
            </style>
            <div class="wooden-plaque">
              <!-- Corroded Bolts -->
              <div class="bolt top-left"></div>
              <div class="bolt bottom-left"></div>
              <div class="bolt top-right"></div>
              <div class="bolt bottom-right"></div>
          
              <!-- Dynamic Content Area -->
              <div class="plaque-content">${plaqueText}</div>
            </div>
        `;

            // Live Site Rendering
            this.shadowRoot.innerHTML = content;
            
            // Wire up your Velo event listeners
            const plaque = this.shadowRoot.querySelector('.wooden-plaque');

            plaque.addEventListener('click', (e) => {
                e.preventDefault();
                this.dispatchEvent(new CustomEvent('plaqueClicked', {
                    bubbles: true,
                    composed: true
                }));
            });
    }
}

customElements.define('wooden-plaque-container', WoodenPlaqueContainer);
