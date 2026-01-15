// UMID Network Section JavaScript
(function(){
  const nodes = [
    {name:"Maulana Azad Medical College, New Delhi", img:"https://images.unsplash.com/photo-1586478870928-5d4cae1b4f5b?auto=format&fit=crop&w=800&q=60", url:"#mamc"},
    {name:"AIIMS, Rishikesh", img:"https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=800&q=60", url:"https://aiimsrishikesh.edu.in/"},
    {name:"AIIMS, Jodhpur", img:"https://images.unsplash.com/photo-15331050712-3a8b67e6f0b8?auto=format&fit=crop&w=800&q=60", url:"https://aiimsjodhpur.edu.in/"},
    {name:"AIIMS, Bhopal", img:"https://images.unsplash.com/photo-1547462966-5bfa5cfb4b2d?auto=format&fit=crop&w=800&q=60", url:"https://aiimsbhopal.edu.in/"},
    {name:"AIIMS, Bhubaneswar", img:"https://images.unsplash.com/photo-1540569014015-19a2f3ef8d8c?auto=format&fit=crop&w=800&q=60", url:"https://aiimsbhubaneswar.nic.in/"},
    {name:"JIPMER, Puducherry", img:"https://images.unsplash.com/photo-1505765055-45f3a8bd3cfa?auto=format&fit=crop&w=800&q=60", url:"https://www.jipmer.edu.in/"}
  ];

  const strip = document.getElementById('strip');
  const connectors = document.getElementById('connectors');
  const mainNode = document.getElementById('mainNode');
  const scrollArea = document.getElementById('scrollArea');

  // Check if elements exist
  if (!strip || !connectors || !mainNode || !scrollArea) {
    console.error('UMID Network: Required elements not found');
    return;
  }

  // Duplicate for infinite loop
  const loopNodes = [...nodes, ...nodes];
  loopNodes.forEach(n=>{
    const a=document.createElement('a');
    a.href=n.url;
    a.target="_blank";
    a.className='node';
    a.innerHTML=`<img src="${n.img}" alt="${n.name}"><div class="label">${n.name}</div>`;
    strip.appendChild(a);
  });

  let offset=0;
  let speed=0.3;
  let isAnimating=true;
  let isPaused=false;

  function animate(){
    if(isAnimating && !isPaused){
      offset -= speed;
      const width = strip.scrollWidth/2;
      if(Math.abs(offset)>=width) offset=0;
      strip.style.transform=`translateX(${offset}px)`;
      drawLines();
    }
    requestAnimationFrame(animate);
  }

  // Pause on hover over any node
  const allNodes = strip.querySelectorAll('.node');
  allNodes.forEach(node=>{
    node.addEventListener('mouseenter',()=>{
      isPaused=true;
    });
    node.addEventListener('mouseleave',()=>{
      isPaused=false;
    });
  });

  // Pause on main node hover
  mainNode.addEventListener('mouseenter',()=>{
    isPaused=true;
  });
  mainNode.addEventListener('mouseleave',()=>{
    isPaused=false;
  });

  // Manual drag control
  let isDown=false,startX,lastX;
  scrollArea.addEventListener('pointerdown',e=>{
    isDown=true;
    startX=e.clientX;
    lastX=offset;
    isAnimating=false;
  });
  scrollArea.addEventListener('pointermove',e=>{
    if(!isDown)return;
    offset=lastX+(e.clientX-startX);
    strip.style.transform=`translateX(${offset}px)`;
    drawLines();
  });
  window.addEventListener('pointerup',()=>{
    isDown=false;
    isAnimating=true;
  });

  function drawLines(){
    connectors.innerHTML='';
    const sectionRect = document.getElementById('networkSection').getBoundingClientRect();
    const mainRect = mainNode.getBoundingClientRect();
    const mainX = mainRect.left + mainRect.width/2;
    const mainY = mainRect.bottom;

    [...strip.children].forEach(node=>{
      const r=node.getBoundingClientRect();
      const x=r.left+r.width/2;
      const y=r.top;
      const path=document.createElementNS('http://www.w3.org/2000/svg','path');
      const dx=Math.abs(mainX-x);
      const curve=Math.min(120,dx*0.3);
      
      // Draw lines from main node downward - using section container as reference
      const d=`M${mainX-sectionRect.left},${mainY-sectionRect.top} C${mainX-sectionRect.left},${mainY-sectionRect.top+curve} ${x-sectionRect.left},${y-sectionRect.top-curve} ${x-sectionRect.left},${y-sectionRect.top}`;
      path.setAttribute('d',d);
      path.setAttribute('class','connector-line');
      connectors.appendChild(path);
    });
  }

  window.addEventListener('resize',drawLines);
  window.addEventListener('load',()=>{
    drawLines();
    requestAnimationFrame(animate);
  });

  // If page is already loaded, initialize immediately
  if (document.readyState === 'complete') {
    drawLines();
    requestAnimationFrame(animate);
  }
})();