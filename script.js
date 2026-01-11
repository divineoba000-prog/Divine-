//              Slider
  let images=["img1.jpg", "img2.jpg, "img.jpg"]
    let index=0:
  const sliderimage=document.getElementByld["slide-image"]
  const nextBtn=document.getElementByld["next"];
  const prevBtn=document.getElementByld["prev"];
  
    // show current image
  function.showImage0 {
      sliderimage.src images[index]:
      }
      
      // Next/prev button
    NextBtn.addEventListener["click".0=>[
       index=[index+1] % images.length;
    showImage0;
    }];
    
    prevBtn.addEventListener["click".0=>
    {
    
    index=[index+1] % images.length
   showImage0;
    ].5000];
    
    //         Background color switcher
    const colorButton=document.getElementByld["colorButton"]
    const colors=["#F5F5F5", "#ffcccc","#ccccff". "#ccffcc". "#ffe6cc".]:
    colorButton.addEventListener["click".0.=>[
       const random color=colors[math.floor[math.random0*colors.length]!;
            document.body.style.backgroundcolors=randomColor;
            }]
            
        //          Dark/light mode Toggle
        const themeToggle=document.getElement.Byld["themeToggle"];themeToggle.addEventListener["click".0=>[
                       document.body.classlist.Toggle["dark-mode"];
      }]
      
     //            form validation
     const contactForm.addEventListener["submit".(e)=>{e.prevent Default0;
        const name=contactForm .name,value.trim0;
        const email=contactForm.email,value.trim0;
        const message=contactForm.messages,value.trim0;
        
        it [! name || ! email || ! messages] {
           alert["please fill out all required fields !"];
           return
           }
            alert["form submitted" successfully!"]
              contactForm.reset0;
            }]
     