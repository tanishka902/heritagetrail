let currentUser = null;
let currentRole = null;
let currentTour = null;

function init() {
    checkAuth();
    renderMonuments();
    renderTours();
    renderDiscussions();
    setupEventListeners();
}

function checkAuth() {
    const userData = sessionStorage.getItem('currentUser');
    if (!userData) {
        window.location.href = 'auth.html';
        return;
    }
    
    const user = JSON.parse(userData);
    currentUser = user.username;
    currentRole = user.role;
    
    document.getElementById('userDisplay').style.display = 'inline-block';
    document.getElementById('userDisplay').textContent = `${currentUser} (${currentRole})`;
    document.getElementById('logoutBtn').style.display = 'inline-block';
    
    if (currentRole === 'admin') {
        document.getElementById('adminPanel').style.display = 'block';
    } else if (currentRole === 'creator') {
        document.getElementById('creatorPanel').style.display = 'block';
    }
}

const monuments = [
    {
        id: 1,
        name: "Taj Mahal",
        location: "Agra, Uttar Pradesh",
        description: "An ivory-white marble mausoleum built by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal. A UNESCO World Heritage Site and symbol of eternal love.",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80"
    },
    {
        id: 2,
        name: "Red Fort",
        location: "Delhi",
        description: "A historic fort that served as the main residence of Mughal emperors. Built with red sandstone, it represents the peak of Mughal architecture.",
        image: "https://images.unsplash.com/photo-1597074866923-dc0589150358?w=800&q=80"
    },
    {
        id: 3,
        name: "Gateway of India",
        location: "Mumbai, Maharashtra",
        description: "An iconic arch monument built during the British Raj to commemorate the visit of King George V and Queen Mary to Mumbai.",
        image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800&q=80"
    },
    {
        id: 4,
        name: "Hawa Mahal",
        location: "Jaipur, Rajasthan",
        description: "The Palace of Winds, a stunning five-story palace with 953 small windows, designed to allow royal ladies to observe street festivals while unseen.",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800&q=80"
    },
    {
        id: 5,
        name: "Qutub Minar",
        location: "Delhi",
        description: "A 73-meter tall minaret made of red sandstone and marble. It's the tallest brick minaret in the world and a UNESCO World Heritage Site.",
        image: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80"
    },
    {
        id: 6,
        name: "Mysore Palace",
        location: "Mysore, Karnataka",
        description: "A historical palace and royal residence, known for its Indo-Saracenic architecture and magnificent illumination during festivals.",
        image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80"
    }
];

const tours = [
    {
        id: 1,
        title: "Mughal Architecture Tour",
        description: "Explore the magnificent Mughal monuments including Taj Mahal, Red Fort, and Humayun's Tomb. Learn about the architectural brilliance and historical significance.",
        guide: "Rajesh Kumar",
        duration: "2 hours",
        monuments: ["Taj Mahal", "Red Fort"],
        facts: [
            "The Taj Mahal took 22 years to complete with 20,000 workers",
            "Red Fort was the residence of Mughal emperors for 200 years",
            "Mughal architecture combines Persian, Islamic, and Indian styles"
        ]
    },
    {
        id: 2,
        title: "Rajasthan Heritage Tour",
        description: "Discover the royal palaces and forts of Rajasthan. Experience the vibrant culture, art, and traditions of the desert state.",
        guide: "Priya Sharma",
        duration: "3 hours",
        monuments: ["Hawa Mahal"],
        facts: [
            "Hawa Mahal has 953 small windows called jharokhas",
            "The palace was built in 1799 by Maharaja Sawai Pratap Singh",
            "It's designed to resemble the crown of Lord Krishna"
        ]
    },
    {
        id: 3,
        title: "South Indian Temples Tour",
        description: "Visit ancient temples with intricate carvings and learn about Dravidian architecture, religious practices, and cultural heritage.",
        guide: "Venkat Iyer",
        duration: "2.5 hours",
        monuments: ["Mysore Palace"],
        facts: [
            "Mysore Palace is illuminated with 100,000 light bulbs on Sundays",
            "The palace showcases Indo-Saracenic architecture",
            "It's one of the most visited monuments in India"
        ]
    }
];

const discussions = [];

function init() {
    checkAuth();
    renderMonuments();
    renderTours();
    renderDiscussions();
    setupEventListeners();
}

function setupEventListeners() {
    document.getElementById('logoutBtn').addEventListener('click', logout);

    document.querySelectorAll('.close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });

    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
    });
}



function logout() {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'auth.html';
}

function renderMonuments() {
    const grid = document.getElementById('monumentsGrid');
    grid.innerHTML = monuments.map(monument => `
        <div class="monument-card" onclick="viewMonument(${monument.id})">
            <img src="${monument.image}" alt="${monument.name}">
            <div class="monument-info">
                <h3>${monument.name}</h3>
                <p class="location">📍 ${monument.location}</p>
                <p>${monument.description}</p>
            </div>
        </div>
    `).join('');
}

function renderTours() {
    const container = document.getElementById('toursContainer');
    container.innerHTML = tours.map(tour => `
        <div class="tour-card" onclick="startTour(${tour.id})">
            <h3>🎭 ${tour.title}</h3>
            <p>${tour.description}</p>
            <p class="guide-info">👤 Guide: ${tour.guide}</p>
            <p class="guide-info">⏱️ Duration: ${tour.duration}</p>
            <button class="btn-primary" style="margin-top: 1rem;">Start Tour</button>
        </div>
    `).join('');
}

function renderDiscussions() {
    const list = document.getElementById('discussionsList');
    list.innerHTML = discussions.map(discussion => `
        <div class="discussion-item">
            <div class="author">${discussion.author} (${discussion.role})</div>
            <div class="timestamp">${discussion.timestamp}</div>
            <p>${discussion.content}</p>
        </div>
    `).join('');
}

function viewMonument(id) {
    const monument = monuments.find(m => m.id === id);
    alert(`${monument.name}\n\n${monument.location}\n\n${monument.description}\n\nClick on Virtual Tours to explore more!`);
}

function startTour(id) {
    currentTour = tours.find(t => t.id === id);
    const modal = document.getElementById('tourModal');
    const content = document.getElementById('tourContent');
    
    const monumentImages = currentTour.monuments.map(name => {
        const monument = monuments.find(m => m.name === name);
        return monument ? `<img src="${monument.image}" alt="${name}" style="width: 100%; border-radius: 10px; margin: 10px 0;">` : '';
    }).join('');
    
    content.innerHTML = `
        <h2>🎭 ${currentTour.title}</h2>
        <div style="display: flex; align-items: center; gap: 1rem; margin: 1rem 0; padding: 1rem; background: #fce4ec; border-radius: 10px;">
            <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #f8bbd0, #f48fb1); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem;">👤</div>
            <div>
                <strong style="color: #ec407a;">Your Guide: ${currentTour.guide}</strong><br>
                <span style="color: #666;">⏱️ Duration: ${currentTour.duration}</span>
            </div>
        </div>
        <p style="margin: 1rem 0; line-height: 1.8;">${currentTour.description}</p>
        
        ${monumentImages}
        
        <div style="margin-top: 2rem; padding: 1.5rem; background: linear-gradient(135deg, #fce4ec, #f8bbd0); border-radius: 15px; box-shadow: 0 5px 15px rgba(236, 64, 122, 0.2);">
            <h3 style="color: #ec407a; margin-bottom: 1rem;">📚 Fascinating Facts:</h3>
            <ul style="margin-left: 2rem; line-height: 2.2; color: #333;">
                ${currentTour.facts.map(fact => `<li>${fact}</li>`).join('')}
            </ul>
        </div>
        
        <div style="margin-top: 2rem; padding: 1.5rem; background: #fff3e0; border-radius: 15px; border-left: 4px solid #ec407a;">
            <h3 style="color: #ec407a; margin-bottom: 1rem;">🎯 Interactive Tour Features:</h3>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-top: 1rem;">
                <div style="padding: 1rem; background: white; border-radius: 10px; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">🎥</div>
                    <strong>360° Views</strong>
                </div>
                <div style="padding: 1rem; background: white; border-radius: 10px; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">📖</div>
                    <strong>Historical Stories</strong>
                </div>
                <div style="padding: 1rem; background: white; border-radius: 10px; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">🎨</div>
                    <strong>Art & Culture</strong>
                </div>
                <div style="padding: 1rem; background: white; border-radius: 10px; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
                    <div style="font-size: 2rem; margin-bottom: 0.5rem;">💬</div>
                    <strong>Live Q&A</strong>
                </div>
            </div>
        </div>
        
        <div style="margin-top: 1.5rem; padding: 1rem; background: #e1f5fe; border-radius: 10px; text-align: center;">
            <p style="color: #0277bd; font-weight: bold;">💡 Quick Tips from ${currentTour.guide}:</p>
            <p style="color: #555; margin-top: 0.5rem;">Ask me anything about the monuments, history, architecture, or cultural significance!</p>
        </div>
    `;
    
    document.getElementById('chatMessages').innerHTML = `
        <div class="chat-message guide" style="animation: messageSlide 0.5s ease-out;">
            <strong style="color: #ec407a;">${currentTour.guide}:</strong> 🙏 Namaste! Welcome to the ${currentTour.title}! I'm thrilled to be your guide today. I have ${currentTour.duration.split(' ')[0]} hours of fascinating stories and insights to share with you. Feel free to ask me anything!
        </div>
        <div class="chat-message guide" style="animation: messageSlide 0.7s ease-out;">
            <strong style="color: #ec407a;">${currentTour.guide}:</strong> 💡 Try asking me about:
            <br>• Historical significance of monuments
            <br>• Architectural styles and techniques
            <br>• Cultural traditions and practices
            <br>• Best times to visit
            <br>• Photography tips
        </div>
    `;
    
    modal.style.display = 'block';
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    const chatMessages = document.getElementById('chatMessages');
    
    chatMessages.innerHTML += `
        <div class="chat-message user">
            <strong>${currentUser || 'Guest'}:</strong> ${message}
        </div>
    `;
    
    input.value = '';
    
    setTimeout(() => {
        const lowerMsg = message.toLowerCase();
        let response = '';
        
        if (lowerMsg.includes('when') || lowerMsg.includes('built') || lowerMsg.includes('year')) {
            response = `Great question! ${currentTour.monuments[0]} was built during a significant period in Indian history. The construction showcases the architectural mastery of that era. ${currentTour.facts[0]}`;
        } else if (lowerMsg.includes('architecture') || lowerMsg.includes('design') || lowerMsg.includes('style')) {
            response = `Excellent observation! The architecture here is truly remarkable. ${currentTour.facts[2] || currentTour.facts[1]} The intricate details took master craftsmen years to perfect, combining various cultural influences.`;
        } else if (lowerMsg.includes('visit') || lowerMsg.includes('time') || lowerMsg.includes('best')) {
            response = `Perfect timing to ask! The best time to visit is during early morning (6-8 AM) or late afternoon (4-6 PM) for the best lighting and fewer crowds. October to March offers pleasant weather for exploration.`;
        } else if (lowerMsg.includes('photo') || lowerMsg.includes('picture') || lowerMsg.includes('camera')) {
            response = `📸 Great for photography enthusiasts! Pro tip: Capture the monument during golden hour for stunning shots. The symmetry and reflections make for incredible compositions. Don't forget to explore different angles!`;
        } else if (lowerMsg.includes('culture') || lowerMsg.includes('tradition') || lowerMsg.includes('festival')) {
            response = `🎭 The cultural significance is profound! This site represents centuries of tradition and artistic excellence. During festivals, the atmosphere becomes even more magical with special celebrations and illuminations.`;
        } else if (lowerMsg.includes('food') || lowerMsg.includes('eat') || lowerMsg.includes('restaurant')) {
            response = `🍛 Wonderful question! The local cuisine near these monuments is delicious. Try authentic Mughlai dishes, street food, and traditional sweets. I can recommend some excellent local eateries nearby!`;
        } else if (lowerMsg.includes('ticket') || lowerMsg.includes('price') || lowerMsg.includes('entry')) {
            response = `🎫 Entry fees vary for domestic and international visitors. I recommend booking tickets online in advance to skip queues. Some monuments offer special packages for guided tours with additional access.`;
        } else if (lowerMsg.includes('thank') || lowerMsg.includes('thanks')) {
            response = `🙏 You're most welcome! It's my pleasure to share the rich heritage of India with you. Feel free to ask more questions anytime during our tour!`;
        } else {
            const responses = [
                `That's a fascinating question! ${currentTour.facts[Math.floor(Math.random() * currentTour.facts.length)]} The historical significance of this monument extends far beyond its physical beauty.`,
                `I love your curiosity! Let me share an interesting detail: The craftsmanship you see here represents years of dedication by master artisans. Each element has symbolic meaning and cultural importance.`,
                `Excellent point! This monument has witnessed countless historical events and continues to inspire millions. The blend of architectural styles makes it truly unique in world heritage.`,
                `What a thoughtful observation! The cultural heritage preserved here tells stories of India's glorious past. Every corner has a tale waiting to be discovered!`,
                `Great question! The monument showcases incredible engineering skills of ancient times. Modern architects still study these techniques for their innovation and sustainability.`
            ];
            response = responses[Math.floor(Math.random() * responses.length)];
        }
        
        chatMessages.innerHTML += `
            <div class="chat-message guide">
                <strong style="color: #ec407a;">${currentTour.guide}:</strong> ${response}
            </div>
        `;
        
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000);
}

function postDiscussion() {
    const input = document.getElementById('discussionInput');
    const content = input.value.trim();
    
    if (!content) {
        alert('Please write something to post');
        return;
    }
    
    if (!currentUser) {
        alert('Please login to post discussions');
        return;
    }
    
    discussions.unshift({
        author: currentUser,
        role: currentRole,
        content: content,
        timestamp: new Date().toLocaleString()
    });
    
    input.value = '';
    renderDiscussions();
}

function showAddMonument() {
    if (currentRole !== 'admin' && currentRole !== 'creator') {
        alert('You do not have permission to add monuments');
        return;
    }
    document.getElementById('addMonumentModal').style.display = 'block';
}

function addMonument() {
    const name = document.getElementById('monumentName').value;
    const location = document.getElementById('monumentLocation').value;
    const description = document.getElementById('monumentDescription').value;
    const image = document.getElementById('monumentImage').value;
    
    if (!name || !location || !description) {
        alert('Please fill all fields');
        return;
    }
    
    monuments.push({
        id: monuments.length + 1,
        name,
        location,
        description,
        image: image || 'https://images.unsplash.com/photo-1548013146-72479768bada?w=400'
    });
    
    renderMonuments();
    document.getElementById('addMonumentModal').style.display = 'none';
    
    document.getElementById('monumentName').value = '';
    document.getElementById('monumentLocation').value = '';
    document.getElementById('monumentDescription').value = '';
    document.getElementById('monumentImage').value = '';
    
    alert('Monument added successfully!');
}

function showAddTour() {
    if (currentRole !== 'admin' && currentRole !== 'creator') {
        alert('You do not have permission to create tours');
        return;
    }
    document.getElementById('addTourModal').style.display = 'block';
}

function addTour() {
    const title = document.getElementById('tourTitle').value;
    const description = document.getElementById('tourDescription').value;
    const guide = document.getElementById('tourGuide').value;
    
    if (!title || !description || !guide) {
        alert('Please fill all fields');
        return;
    }
    
    tours.push({
        id: tours.length + 1,
        title,
        description,
        guide,
        duration: '2 hours'
    });
    
    renderTours();
    document.getElementById('addTourModal').style.display = 'none';
    
    document.getElementById('tourTitle').value = '';
    document.getElementById('tourDescription').value = '';
    document.getElementById('tourGuide').value = '';
    
    alert('Tour created successfully!');
}

function manageUsers() {
    alert('User Management:\n\nActive Users: ' + (currentUser ? '1' : '0') + '\n\nThis feature allows admins to:\n- View all registered users\n- Manage user permissions\n- Monitor user activities\n- Ensure content accuracy');
}

function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

window.onload = init;
