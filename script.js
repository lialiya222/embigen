class UniverseExplorer {
    constructor() {
        this.currentStage = 0;
        this.stages = [
            'earth', 'solarSystem', 'oortCloud', 'milkyWay', 
            'localGroup', 'laniakea', 'universe'
        ];
        
        this.stageNames = [
            'Earth', 'Solar System', 'Oort Cloud', 'Milky Way Galaxy',
            'Local Galaxy Group', 'Laniakea Supercluster', 'Observable Universe'
        ];
        
        this.lightYearDistances = [
            '0', '0.001', '1', '100,000', '10 million', '500 million', '93 billion'
        ];
        
        this.objectSizes = [
            'Diameter: 12,742 km',
            'Diameter: 287 billion km',
            'Diameter: 2 light years',
            'Diameter: 100,000 light years',
            'Diameter: 10 million light years',
            'Diameter: 500 million light years',
            'Diameter: 93 billion light years'
        ];
        
        this.objectMasses = [
            'Mass: 5.97 × 10²⁴ kg',
            'Mass: 1.99 × 10³⁰ kg (Sun)',
            'Mass: ~3 × 10²⁵ kg',
            'Mass: ~1.5 × 10¹² solar masses',
            'Mass: ~2 × 10¹² solar masses',
            'Mass: ~10¹⁷ solar masses',
            'Mass: ~10²³ solar masses'
        ];
        
        this.infoData = {
            earth: {
                title: '🌍 Earth',
                content: `
                    <p><strong>🚀 The Blue Marble</strong></p>
                    <p>• Only known planet with life in the universe</p>
                    <p>• 71% water-covered, 29% land</p>
                    <p>• Home to 8.1 billion humans and 8.7 million species</p>
                    <p>• <em>Fun Fact:</em> Earth travels 67,000 mph around the Sun!</p>
                `
            },
            solarSystem: {
                title: '☀️ Solar System',
                content: `
                    <p><strong>🌟 Our Cosmic Neighborhood</strong></p>
                    <p>• 8 planets, 5 dwarf planets, 200+ moons</p>
                    <p>• Sun contains 99.86% of all mass</p>
                    <p>• Takes 230 million years to orbit galaxy center</p>
                    <p>• <em>Fun Fact:</em> You could fit all planets between Earth and Moon!</p>
                `
            },
            oortCloud: {
                title: '❄️ Oort Cloud',
                content: `
                    <p><strong>🌌 The Solar System's Icy Border</strong></p>
                    <p>• Trillions of icy objects in deep freeze</p>
                    <p>• Source of spectacular long-period comets</p>
                    <p>• Extends 2,000-200,000 AU from Sun</p>
                    <p>• <em>Fun Fact:</em> Takes comets 30 million years to reach us!</p>
                `
            },
            milkyWay: {
                title: '🌌 Milky Way Galaxy',
                content: `
                    <p><strong>⭐ Our Spiral Home</strong></p>
                    <p>• 100-400 billion stars in spiral arms</p>
                    <p>• We're 26,000 light-years from center</p>
                    <p>• Contains supermassive black hole Sagittarius A*</p>
                    <p>• <em>Fun Fact:</em> Galaxy rotates at 168 miles per second!</p>
                `
            },
            localGroup: {
                title: '🌠 Local Galaxy Group',
                content: `
                    <p><strong>👥 Galactic Family</strong></p>
                    <p>• 54 galaxies bound by gravity</p>
                    <p>• Milky Way & Andromeda will collide in 4.5 billion years</p>
                    <p>• Spans 10 million light-years</p>
                    <p>• <em>Fun Fact:</em> Andromeda is approaching at 250,000 mph!</p>
                `
            },
            laniakea: {
                title: '🌌 Laniakea Supercluster',
                content: `
                    <p><strong>🏔️ "Immense Heaven"</strong></p>
                    <p>• 100,000 galaxies across 500 million light-years</p>
                    <p>• We're on the outskirts, moving toward Great Attractor</p>
                    <p>• Named after Hawaiian "immense heaven"</p>
                    <p>• <em>Fun Fact:</em> Contains 100,000 times more galaxies than Local Group!</p>
                `
            },
            universe: {
                title: '🌌 Observable Universe',
                content: `
                    <p><strong>🚀 The Ultimate Frontier</strong></p>
                    <p>• 93 billion light-years across</p>
                    <p>• 2 trillion galaxies, 10²⁴ stars</p>
                    <p>• 13.8 billion years old, expanding faster</p>
                    <p>• <em>Fun Fact:</em> 95% is invisible dark matter & energy!</p>
                `
            }
        };
        
        this.initializeEventListeners();
        this.updateDisplay();
    }
    
    initializeEventListeners() {
        document.getElementById('startButton').addEventListener('click', () => {
            this.startExploration();
        });
        
        document.getElementById('infoButton').addEventListener('click', () => {
            this.showInfo();
        });
        
        document.getElementById('zoomIn').addEventListener('click', () => {
            this.zoomIn();
        });
        
        document.getElementById('zoomOut').addEventListener('click', () => {
            this.zoomOut();
        });
        
        this.initializeSlider();
        
        document.getElementById('closePopup').addEventListener('click', () => {
            this.hideInfo();
        });
        
        document.getElementById('infoPopup').addEventListener('click', (e) => {
            if (e.target.id === 'infoPopup') {
                this.hideInfo();
            }
        });
        
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                case 'ArrowUp':
                    this.zoomIn();
                    break;
                case 'ArrowRight':
                case 'ArrowDown':
                    this.zoomOut();
                    break;
                case 'i':
                case 'I':
                    this.showInfo();
                    break;
                case 'Escape':
                    this.hideInfo();
                    break;
            }
        });
    }
    
    initializeSlider() {
        const handle = document.getElementById('zoomHandle');
        const track = document.querySelector('.zoom-track');
        let isDragging = false;
        
        handle.addEventListener('mousedown', (e) => {
            isDragging = true;
            e.preventDefault();
        });
        
        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            const rect = track.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const percentage = Math.max(0, Math.min(1, x / rect.width));
            const stage = Math.round(percentage * (this.stages.length - 1));
            
            if (stage !== this.currentStage) {
                this.currentStage = stage;
                this.updateDisplay();
            }
        });
        
        document.addEventListener('mouseup', () => {
            isDragging = false;
        });
        
        handle.addEventListener('touchstart', (e) => {
            isDragging = true;
            e.preventDefault();
        });
        
        document.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            
            const rect = track.getBoundingClientRect();
            const x = e.touches[0].clientX - rect.left;
            const percentage = Math.max(0, Math.min(1, x / rect.width));
            const stage = Math.round(percentage * (this.stages.length - 1));
            
            if (stage !== this.currentStage) {
                this.currentStage = stage;
                this.updateDisplay();
            }
        });
        
        document.addEventListener('touchend', () => {
            isDragging = false;
        });
        
        track.addEventListener('click', (e) => {
            const rect = track.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const percentage = Math.max(0, Math.min(1, x / rect.width));
            const stage = Math.round(percentage * (this.stages.length - 1));
            
            this.currentStage = stage;
            this.updateDisplay();
        });
    }
    
    startExploration() {
        document.getElementById('startScreen').classList.remove('active');
        document.getElementById('universeScreen').classList.add('active');
        this.currentStage = 0;
        this.updateDisplay();
    }
    
    zoomIn() {
        if (this.currentStage > 0) {
            this.currentStage--;
            this.updateDisplay();
        }
    }
    
    zoomOut() {
        if (this.currentStage < this.stages.length - 1) {
            this.currentStage++;
            this.updateDisplay();
        }
    }
    
    updateDisplay() {
        this.stages.forEach(stage => {
            const element = document.getElementById(stage);
            if (element) {
                element.classList.remove('active');
            }
        });
        
        const currentObject = document.getElementById(this.stages[this.currentStage]);
        if (currentObject) {
            currentObject.classList.add('active');
        }
        
        const handle = document.getElementById('zoomHandle');
        const track = document.querySelector('.zoom-track');
        if (handle && track) {
            const percentage = this.currentStage / (this.stages.length - 1);
            const trackWidth = track.offsetWidth;
            const handlePosition = percentage * trackWidth;
            handle.style.left = handlePosition + 'px';
        }
        document.getElementById('currentScale').textContent = this.stageNames[this.currentStage];
        document.getElementById('lightYearDistance').textContent = this.lightYearDistances[this.currentStage] + ' light years';
        document.getElementById('objectSize').textContent = this.objectSizes[this.currentStage];
        document.getElementById('objectMass').textContent = this.objectMasses[this.currentStage];
        const zoomInBtn = document.getElementById('zoomIn');
        const zoomOutBtn = document.getElementById('zoomOut');
        zoomInBtn.disabled = this.currentStage === 0;
        zoomOutBtn.disabled = this.currentStage === this.stages.length - 1;
        this.updateBackground();
        this.addTransitionEffects();
    }
    updateBackground() {
        const body = document.body;
        body.className = body.className.replace(/stage-\w+-bg/g, '');
        body.classList.add(this.stages[this.currentStage] + '-bg');
    }
    addTransitionEffects() {
        const currentObject = document.getElementById(this.stages[this.currentStage]);
        if (currentObject) {
            currentObject.style.animation = 'none';
            setTimeout(() => {
                currentObject.style.animation = 'float3D 6s ease-in-out infinite';
            }, 100);
        }
    }
    showInfo() {
        const currentStageName = this.stages[this.currentStage];
        const info = this.infoData[currentStageName];
        
        if (info) {
            document.getElementById('popupTitle').textContent = info.title;
            document.getElementById('popupContent').innerHTML = info.content;
            document.getElementById('infoPopup').classList.add('active');
        }
    }
    hideInfo() {
        document.getElementById('infoPopup').classList.remove('active');
    }
}
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);
document.addEventListener('DOMContentLoaded', () => {
    new UniverseExplorer();
});