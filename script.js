const projectUrl = "https://dev.deepthought.education/assets/uploads/files/files/others/ddugky_project.json";

// Fallback data in case of CORS/Network issues
const fallbackData = {
  "_id": {
    "$oid": "63b64dc9e3b230ebb60a495d"
  },
  "_key": "topic:2085",
  "category": "Course",
  "cid": {
    "$numberDouble": "NaN"
  },
  "commitment": "4 hours",
  "commitment_type": "custom",
  "deadline": "",
  "description": "<p>Have you ever thought, Pareto's Law can be applied to cooking? Your thinking starts when you start thinking beyond your thinking.</p>\n<p>Let's prepare Sandwiches, we will use Pareto&rsquo;s Law. That&rsquo;s an 80-20 approach.<br>80% of the time in researching, and planning and 20% of the time in implementation.</p>\n<p>So for preparing sandwiches, we need vegetables, bread, cheese, butter and much more. So initially we collect all the stuff and then chop the vegetables, grate the cheese, and make a mash of potato. So this all comes in 80% and then comes 20% where we will roast the bread, spread the sauce, place the mash put some cheese, and heat it for a while and our sandwich is ready.</p>\n<p>Similarly while creating any functionality 80% of the time is spent on consequences that might appear, some parameters we have to take care of, the scope of the variable, and some dependent functions, and then 20% comes from implementation.</p>\n<p>Let's start thinking together, and search for how you can get the essence of project management.</p>",
  "faqs": [],
  "globalTags": [],
  "isActive": true,
  "lastposttime": 0,
  "learning_outcomes": [
    "Bare minimum knowledge of project management",
    "4SA Concept",
    "Would be able to handle any project efficiently"
  ],
  "mainPid": 0,
  "postcount": 0,
  "pre_requisites": [
    "An open mind to learn any concept",
    "Thought of Unlearning and Relearning "
  ],
  "project_image": "https://bs-uploads.toptal.io/blackfish-uploads/components/seo/content/og_image_file/og_image/1114276/0413_What_is_a_Technical_Project_Manager_Luke_Social-21e35c2d76465934c0f844c396db762a.png",
  "short_description": "You can learn project management by applying the simple methods of project management. How you can apply project management in each and every step of your deliverables? Let's figure it out together",
  "slug": "2085/technical-project-management",
  "status": "published",
  "tasks": [
    {
      "task_id": 18882,
      "task_title": "Explore the world of management",
      "task_description": "As a project manager, you play an important role in leading a project through initiation, planning, execution, monitoring, controlling and completion. How? Do you want to manage each and every step of your life?",
      "status": "notworkyet",
      "assets": [
        {
          "asset_id": 18883,
          "asset_title": "Technical Project Management",
          "asset_description": "Story of Alignment\r\nScope of Agility\r\nSpecific Accountable \r\nStaggering Approach\r\n\r\n",
          "asset_content": " https://www.youtube.com/embed/TiMRwri1xJ8",
          "asset_type": "display_asset",
          "asset_content_type": "video"
        },
        {
          "asset_id": 18884,
          "asset_title": "Threadbuild",
          "asset_description": "Watch the video and thread build, and jot out key threads while watching that video.",
          "asset_content": " ",
          "asset_type": "input_asset",
          "asset_content_type": "threadbuilder"
        },
        {
          "asset_id": 18885,
          "asset_title": "Structure your Pointers ",
          "asset_description": "Write a 400-500 word article, from your thread. Publish your understanding, and showcase your learning to the entire world.",
          "asset_content": " ",
          "asset_type": "input_asset",
          "asset_content_type": "article"
        },
        {
          "asset_id": 18886,
          "asset_title": "4SA Method",
          "asset_description": "To explore more read more",
          "asset_content": " https://dtthon.deepthought.education/sharer?id=01aa3cff-db8e-8d9d-afc0-1671715937878",
          "asset_type": "display_asset",
          "asset_content_type": "article"
        }
      ]
    }
  ],
  "tid": 2085,
  "timestamp": 1672891849700,
  "title": "Technical Project Management",
  "type": "project",
  "uid": 100,
  "viewcount": 0,
  "publishedAt": 1672893847792
};

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const projectData = await fetchProjectData();
        if (projectData) {
            handleProjectData(projectData);
        }
    } catch (error) {
        console.error("Error initializing project:", error);
    }
});

async function fetchProjectData() {
    // Per instructions: "The data would come from local JSON vanables"
    // Skipping fetch to use the local fallbackData which we have corrected.
    return fallbackData;
}

function handleProjectData(projectData) {
    // 2. Render Project Details
    const projectTitleEl = document.getElementById('project-title');
    const taskTitleEl = document.getElementById('task-title');
    const taskDescEl = document.getElementById('task-description');
    
    // Assuming we display the first task as per current page context
    // In a real app, this might come from a URL query param
    const currentTask = projectData.tasks[0];
    
    projectTitleEl.textContent = projectData.title;
    taskTitleEl.textContent = currentTask.task_title;
    taskDescEl.textContent = currentTask.task_description;

    // 3. Render Journey Board
    renderJourneyBoard(currentTask);

    // 4. Render Asset Containers (Looping)
    renderAssetContainers(currentTask.assets);
}

function renderJourneyBoard(task) {
    const journeyContent = document.getElementById('journey-board-content');
    journeyContent.innerHTML = ''; // Clear any existing content
    const ul = document.createElement('ul');

    // Add Task Title as the header of the list (Active)
    const taskLi = document.createElement('li');
    taskLi.className = 'active';
    taskLi.textContent = task.task_title;
    ul.appendChild(taskLi);

    // Loop through assets for the list
    task.assets.forEach(asset => {
        const li = document.createElement('li');
        li.textContent = asset.asset_title;
        ul.appendChild(li);
    });

    journeyContent.appendChild(ul);

    // Sidebar Toggle Logic
    const sidebar = document.querySelector('.left-sidebar');
    const toggleBtn = document.querySelector('.toggle-btn');
    
    // Remove existing listeners to avoid duplicates if re-rendering
    const newBtn = toggleBtn.cloneNode(true);
    toggleBtn.parentNode.replaceChild(newBtn, toggleBtn);
    
    newBtn.addEventListener('click', () => {
        sidebar.classList.toggle('collapsed');
        const img = newBtn.querySelector('img');
        if (sidebar.classList.contains('collapsed')) {
             img.style.transform = 'rotate(0deg)'; 
        } else {
             img.style.transform = 'rotate(180deg)'; 
        }
    });
}

function renderAssetContainers(assets) {
    const container = document.getElementById('asset-container');
    container.innerHTML = ''; // Clear container

    assets.forEach(asset => {
        const assetComponent = createAssetContainer(asset);
        container.appendChild(assetComponent);
    });
}

// Reusable Component: Asset Container
function createAssetContainer(asset) {
    const card = document.createElement('div');
    card.className = 'card';
    card.id = `asset-${asset.asset_id}`;

    // --- Card Header ---
    const header = document.createElement('div');
    header.className = 'card-header';
    header.innerHTML = `
        <h3>${asset.asset_title}</h3>
        <i class="fas fa-info-circle"></i>
    `;

    // --- Card Body ---
    const body = document.createElement('div');
    body.className = 'card-body';

    // --- Description Section (Collapsible) ---
    const descContainer = document.createElement('div');
    descContainer.className = 'description-container';
    
    const descHeader = document.createElement('div');
    descHeader.className = 'description-header';
    descHeader.innerHTML = `
        <span class="desc-label"><strong>Description:</strong> ${asset.asset_description}</span>
        <span class="arrow-btn"><i class="fas fa-chevron-up"></i></span> 
    `;

    // Note: Description content logic modified. The prompt says "Description is collapsible".
    // Usually the description text IS the content. 
    // But in the previous code, description text was separate.
    // Let's assume the "description" field is the short text shown in the header or just above.
    // And the collapse part might be for "Methodology" or just the description body if it's long.
    // In previous code: Header had Title. Description container had "Description" label and then the text.
    // Let's stick effectively to previous design but ensure it works.
    
    const descContent = document.createElement('div');
    descContent.className = 'description-content expanded'; 
    descContent.innerHTML = `<p>${asset.asset_description}</p>`; // Using same description for now

    // NOTE: The UI in the screenshot shows "Description: To Explore more read more" then an arrow.
    // And "Description: Story of Alignment..."
    // So the text IS visible in the header? Or is it the label?
    // Let's keep the Header having the label "Description: <Subtitle>" and the content is the body?
    // Actually, looking at the JSON, 'asset_description' is "Story of Alignment...".
    // I will put "Description" literal in the bold, and maybe the text in the content?
    // Or text in the header?
    
    // User requirement: "arrow next to every asset description... expand on clicking the arrow"
    // I will put "Description" in the header. And the actual text in the body.
    descHeader.innerHTML = `
        <span class="desc-label"><strong>Description:</strong></span>
        <span class="arrow-btn"><i class="fas fa-chevron-up"></i></span> 
    `;
    
    descContainer.appendChild(descHeader);
    descContainer.appendChild(descContent);
    
    // Toggle Event
    descHeader.addEventListener('click', () => {
        descContent.classList.toggle('expanded');
        descContent.classList.toggle('collapsed');
        const arrow = descHeader.querySelector('.arrow-btn i');
        if (descContent.classList.contains('collapsed')) {
                arrow.classList.remove('fa-chevron-up');
                arrow.classList.add('fa-chevron-down');
        } else {
                arrow.classList.remove('fa-chevron-down');
                arrow.classList.add('fa-chevron-up');
        }
    });

    body.appendChild(descContainer);

    // --- Asset Specific Content ---
    const contentDiv = document.createElement('div');
    contentDiv.className = 'asset-content';

    // Switch Logic for Content Type
    if (asset.asset_content_type === 'video') {
        contentDiv.innerHTML = `
            <div class="video-container">
                <iframe width="100%" height="250" src="${asset.asset_content}" frameborder="0" allowfullscreen></iframe>
            </div>
        `;
    } else if (asset.asset_content_type === 'threadbuilder') {
            contentDiv.innerHTML = renderThreadBuilder();
    } else if (asset.asset_content_type === 'article' && (!asset.asset_content || asset.asset_content.trim() === '')) {
            contentDiv.innerHTML = renderArticleEditor();
    } else if (asset.asset_content_type === 'article' && asset.asset_content) {
            contentDiv.innerHTML = render4SAMethod(asset.asset_content); // Pass URL if needed
    }

    body.appendChild(contentDiv);
    card.appendChild(header);
    card.appendChild(body);
    
    return card;
}

// Helpers for specific complex HTML blocks
function renderThreadBuilder() {
    return `
        <div class="threadbuild-content">
            <div class="accordion-item">
                    <div class="accordion-header">
                    <i class="fas fa-chevron-up"></i>
                    <span>Thread A</span>
                </div>
                <div class="accordion-content">
                    <div class="input-row">
                        <div class="input-group">
                            <label>Sub thread 1</label>
                            <textarea placeholder="Enter Text here"></textarea>
                        </div>
                        <div class="input-group">
                            <label>Sub Interpretation 1</label>
                            <textarea placeholder="Enter Text here"></textarea>
                        </div>
                    </div>
                    <div class="action-row">
                        <div class="icons">
                            <i class="fas fa-lightbulb"></i>
                            <i class="fas fa-comment-alt"></i>
                            <i class="fas fa-question"></i>
                            <img src="threadbuild_leaf_icon.png" alt="Leaf" class="threadbuild-icon-img">
                        </div>
                        <div class="dropdowns">
                            <select><option>Select Category</option></select>
                            <select><option>Select Process</option></select>
                        </div>
                    </div>
                    <div class="sub-btn-container">
                        <button class="add-sub-btn">+ Sub-thread</button>
                    </div>
                    <div class="summary-group">
                        <label>Summary for Thread A</label>
                        <textarea placeholder="Enter Text Here"></textarea>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderArticleEditor() {
    return `
        <div class="editor-card-content">
            <div class="form-group">
                <label>Title</label>
                <input type="text" class="title-input">
            </div>
            <div class="form-group">
                <label>Content</label>
                <div class="wysiwyg-editor">
                    <div class="editor-top-bar">
                        <span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Format</span><span>Tools</span><span>Table</span><span>Help</span>
                        <img src="icon_undo_strict.png" alt="Undo" class="toolbar-icon-img icon-undo">
                        <img src="icon_redo_strict.png" alt="Redo" class="toolbar-icon-img icon-redo">
                        <img src="icon_expand_new.png" alt="Fullscreen" class="toolbar-icon-img icon-expand">
                        <div class="paragraph-container">
                            <div class="paragraph-rect"></div>
                            <span class="paragraph-text">Paragraph</span>
                        </div>
                        <img src="icon_dot.png" alt="Dot" class="toolbar-icon-img icon-dot-1">
                        <img src="icon_dot.png" alt="Dot" class="toolbar-icon-img icon-dot-2">
                        <img src="icon_dot.png" alt="Dot" class="toolbar-icon-img icon-dot-3">
                    </div>
                    <div class="editor-area"></div>
                </div>
            </div>
        </div>
    `;
}

function render4SAMethod(contentUrl) {
    // Note: The contentUrl might be a JSON link (like the one in the original script)
    // For now, we keep the static HTML structure as per design, 
    // but ideally we would fetch the 4SA content too if it's dynamic.
    // Given the prompt "render all the assets in the task", if 4SA is an asset, we render this block.
    return `
        <div class="foursa-content">
            <div class="accordion foursa-accordion">
                <div class="accordion-item bg-light">
                    <div class="accordion-header">
                        <i class="fas fa-chevron-up"></i>
                        <span>Introduction</span>
                    </div>
                    <div class="accordion-content">
                        <p>The 4SA Method , How to bring a idea into progress ?</p>
                        <a href="#" class="see-more">See More</a>
                    </div>
                </div>
                <div class="accordion-item">
                        <div class="accordion-header">
                        <i class="fas fa-chevron-up"></i>
                        <span>Thread A</span>
                    </div>
                        <div class="accordion-content">
                        <p>How are you going to develop your strategy ?</p>
                            <a href="#" class="see-more">See More</a>
                    </div>
                </div>
                    <div class="accordion-item">
                    <div class="accordion-header example-header">
                        <span>Example 1</span>
                    </div>
                        <div class="accordion-content">
                        <p>You have a concept , How will you put into progress?</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}
