// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-关于我",
    title: "关于我",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-博客",
          title: "博客",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "nav-github-仓库",
          title: "GitHub 仓库",
          description: "Edit the `_data/repositories.yml` and change the `github_users` and `github_repos` lists to include your own GitHub profile and repositories.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "post-从单-agent-到企业级-workflow-讲透-agent-的-7-种主流架构",
        
          title: "从单 Agent 到企业级 Workflow：讲透 Agent 的 7 种主流架构",
        
        description: "Single Agent、ReAct、Plan &amp; Execute、Multi-Agent、Router + Skill、Blackboard、Graph / Workflow，逐一拆解它们到底在解决什么问题，以及面对一个具体业务该怎么选。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/agent-architectures/";
          
        },
      },{id: "post-ai-agent-的手脚-接口与操作手册-一次讲透-tools-mcp-和-skills",
        
          title: "AI Agent 的手脚、接口与操作手册：一次讲透 Tools、MCP 和 Skills",
        
        description: "从「能执行」到「能连接」再到「能按专业方法完成任务」，拆解企业 Agent 架构里 Tools、MCP、Skills 三者到底各管什么，以及它们应该如何配合。",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/tools-mcp-skills/";
          
        },
      },{id: "post-高性价比人生指南",
        
          title: "高性价比人生指南",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/how_to_live_better.pdf";
          
        },
      },{id: "post-简历模板",
        
          title: "简历模板",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/resume-template/";
          
        },
      },{id: "post-langgraph-底层原理-它是怎么把-llm-变成一台状态机的",
        
          title: "LangGraph 底层原理：它是怎么把 LLM 变成一台状态机的",
        
        description: "深入解析 LangGraph 的状态机设计，从 StateGraph 到 Reducer，看懂 LLM Agent 的执行引擎",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/langgraph-state-machine/";
          
        },
      },{id: "post-ai-面试问题",
        
          title: "AI 面试问题",
        
        description: "AI interview questions",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/ai-interview/";
          
        },
      },{id: "post-hermes-的一些资源文档",
        
          title: "Hermes 的一些资源文档",
        
        description: "Some resource documents of Hermes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/hermes-doc/";
          
        },
      },{id: "post-macos-系统安装赫尔墨斯",
        
          title: "macOS 系统安装赫尔墨斯",
        
        description: "Install Hermes Agent + hermes-web-ui on macOS Intel",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/Hermes-macOS-Intel/";
          
        },
      },{id: "post-openclaw-记忆系统源码拆解-从写入到晋升的全链路",
        
          title: "OpenClaw 记忆系统源码拆解：从写入到晋升的全链路",
        
        description: "how OpenClaw&#39;s memory pipeline works and where it falls short",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/openclaw-memory-system/";
          
        },
      },{id: "post-从-openclaw-源码看-agent-系统设计的三个维度",
        
          title: "从 OpenClaw 源码看 Agent 系统设计的三个维度",
        
        description: "what can we learn from OpenClaw&#39;s architecture design",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/openclaw-design-philosophy/";
          
        },
      },{id: "post-agent-memory-架构思考-从本质命题到系统设计",
        
          title: "Agent Memory 架构思考：从本质命题到系统设计",
        
        description: "rethinking memory architecture for AI agents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/agent-memory-architecture/";
          
        },
      },{id: "post-关于学习",
        
          title: "关于学习",
        
        description: "张雪峰很有感染力的一段话",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/college/";
          
        },
      },{id: "post-pyarmor-包",
        
          title: "Pyarmor 包",
        
        description: "Python 混淆技术",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2026/code-confusion/";
          
        },
      },{id: "post-ai-agent-记忆系统",
        
          title: "AI Agent 记忆系统",
        
        description: "从短期到长期的技术架构与时间",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/memory/";
          
        },
      },{id: "post-langgraph-学习",
        
          title: "LangGraph 学习",
        
        description: "多智能体",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/langgraph/";
          
        },
      },{id: "post-初识多智能体",
        
          title: "初识多智能体",
        
        description: "多智能体",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/multi-agent/";
          
        },
      },{id: "post-为什么现在的成年人都没有大人的感觉",
        
          title: "为什么现在的成年人都没有大人的感觉？",
        
        description: "回答来自知乎",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/grown-up/";
          
        },
      },{id: "post-python-进阶之字典的-missing",
        
          title: "Python 进阶之字典的 __missing__",
        
        description: "深入了解 Python 字典的 __missing__ 方法",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/dict/";
          
        },
      },{id: "post-python-进阶之布尔值",
        
          title: "Python 进阶之布尔值",
        
        description: "bool",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/bool/";
          
        },
      },{id: "post-yml-amp-yaml",
        
          title: "yml &amp; yaml ?",
        
        description: "傻傻分不清楚",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/yaml/";
          
        },
      },{id: "post-python-进阶之-init-py",
        
          title: "Python 进阶之 __init__.py",
        
        description: "一个容易被忽略的文件",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/init/";
          
        },
      },{id: "post-python-uv-包的应用",
        
          title: "Python uv 包的应用",
        
        description: "淘汰 pip",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/uv/";
          
        },
      },{id: "post-搭建一个清晰的-fastapi-项目骨架",
        
          title: "搭建一个清晰的 FastAPI 项目骨架",
        
        description: "从一开始就建立规范、合理的项目结构，是打造高质量、可维护应用程序的关键一步，无论项目大小",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/fastapi/";
          
        },
      },{id: "post-server-sent-events-sse",
        
          title: "Server-Sent Events (SSE)",
        
        description: "技术解析与实战",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/sse/";
          
        },
      },{id: "post-记忆策略与技术实现",
        
          title: "记忆策略与技术实现",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/memory/";
          
        },
      },{id: "post-mcp-架构设计模式",
        
          title: "MCP 架构设计模式",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/mcp-design/";
          
        },
      },{id: "post-函数调用与上下文协议",
        
          title: "函数调用与上下文协议",
        
        description: "function calling &amp; model context protocol",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/mcp/";
          
        },
      },{id: "post-langchain-学习",
        
          title: "LangChain 学习",
        
        description: "LangChain中文文档：https://www.langchain.asia/",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/langchain/";
          
        },
      },{id: "post-使用-jekyll-搭建自己的博客",
        
          title: "使用 jekyll 搭建自己的博客",
        
        description: "basic knowledge is required, but not too much",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/github-pages/";
          
        },
      },{id: "post-一位父亲写给儿子的婚前寄语",
        
          title: "一位父亲写给儿子的婚前寄语",
        
        description: "a great great father",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/father-to-son/";
          
        },
      },{id: "post-智能体与工作流",
        
          title: "智能体与工作流",
        
        description: "agent &amp; workflow",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/aigc/";
          
        },
      },{id: "post-提示词",
        
          title: "提示词",
        
        description: "prompt",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/prompt/";
          
        },
      },{id: "post-有关于人工智能",
        
          title: "有关于人工智能",
        
        description: "all in ai",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/ai/";
          
        },
      },{id: "post-人这一生为什么要读很多的书",
        
          title: "人这一生为什么要读很多的书？",
        
        description: "why do people need to read a lot of books",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/why-need-read/";
          
        },
      },{id: "post-面试准备思路",
        
          title: "面试准备思路",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/interview/";
          
        },
      },{id: "post-nginx-编译与安装及自签名-ssl-证书生成与配置",
        
          title: "Nginx 编译与安装及自签名 SSL 证书生成与配置",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/nginx-https-config/";
          
        },
      },{id: "post-edc-大饱眼福",
        
          title: "EDC 大饱眼福",
        
        description: "玩到最后就是拍照",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/favorite-edc/";
          
        },
      },{id: "post-linux-操作系统对log的一些处理手段的记录",
        
          title: "Linux 操作系统对log的一些处理手段的记录",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/grep/";
          
        },
      },{id: "post-python-基础",
        
          title: "python 基础",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/python/";
          
        },
      },{id: "post-我的笔记",
        
          title: "我的笔记",
        
        description: "some private goods",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/my-notes/";
          
        },
      },{id: "post-linux-命令手册",
        
          title: "Linux 命令手册",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/linux/";
          
        },
      },{id: "post-git工作流规范",
        
          title: "Git工作流规范",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/git-workflow/";
          
        },
      },{id: "post-个人简历模板",
        
          title: "个人简历模板",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/resume-template/";
          
        },
      },{id: "post-思考和解决问题的方法",
        
          title: "思考和解决问题的方法",
        
        description: "methods of thinking and problem-solving",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/solve-problem/";
          
        },
      },{id: "post-正则表达式",
        
          title: "正则表达式",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/re/";
          
        },
      },{id: "post-dns协议",
        
          title: "DNS协议",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/dns-protocol/";
          
        },
      },{id: "post-什么时候该离职",
        
          title: "什么时候该离职？",
        
        description: "when to leave",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/when-to-leave/";
          
        },
      },{id: "post-一些编程书籍资源",
        
          title: "一些编程书籍资源",
        
        description: "some books",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/books/";
          
        },
      },{id: "post-三种成本",
        
          title: "三种成本",
        
        description: "three costs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/three-costs/";
          
        },
      },{id: "post-三句义",
        
          title: "三句义",
        
        description: "simple understanding",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/buddhism/";
          
        },
      },{id: "post-既然有-http-请求-为什么还要用-rpc-调用",
        
          title: "既然有 HTTP 请求，为什么还要用 RPC 调用？",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/http-rpc/";
          
        },
      },{id: "post-印第安文化以及-goro-s",
        
          title: "印第安文化以及 Goro’s",
        
        description: "simple record",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/indian-silver/";
          
        },
      },{id: "post-vim-command-常用操作",
        
          title: "Vim Command 常用操作",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/vim-command/";
          
        },
      },{id: "post-使用http-2-0-进行反爬",
        
          title: "使用Http/2.0 进行反爬",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/http2/";
          
        },
      },{id: "post-内卷",
        
          title: "内卷",
        
        description: "involution",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/involution/";
          
        },
      },{id: "post-boringssl-实验",
        
          title: "BoringSSL 实验",
        
        description: "experiment",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/boringSSL/";
          
        },
      },{id: "post-赛博朋克2077故事梗概",
        
          title: "赛博朋克2077故事梗概",
        
        description: "John Wick or Johnny Silverhand",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/cyberpunk2077/";
          
        },
      },{id: "post-我的第一本算法书",
        
          title: "我的第一本算法书",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/my_first_algorithm_book.pdf";
          
        },
      },{id: "post-图解网络",
        
          title: "图解网络",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/illustrated_network.pdf";
          
        },
      },{id: "post-redis-大全",
        
          title: "Redis 大全",
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/a_complete_collection_of_redis.pdf";
          
        },
      },{id: "post-包含各种组件的文章示例",
        
          title: "包含各种组件的文章示例",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/distill/";
          
        },
      },{id: "post-高级图像组件",
        
          title: "高级图像组件",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/advanced-images/";
          
        },
      },{id: "post-图像库组件",
        
          title: "图像库组件",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/photo-gallery/";
          
        },
      },{id: "post-table-of-contents-目录样式-左侧",
        
          title: "Table of Contents 目录样式[左侧]",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/sidebar-table-of-contents/";
          
        },
      },{id: "post-table-of-contents-目录样式-顶部",
        
          title: "Table of Contents 目录样式[顶部]",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/table-of-contents/";
          
        },
      },{id: "post-tables-样式",
        
          title: "Tables 样式",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/tables/";
          
        },
      },{id: "post-custom-blockquotes-样式",
        
          title: "Custom Blockquotes 样式",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/custom-blockquotes/";
          
        },
      },{id: "post-引用样式",
        
          title: "引用样式",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/post-citation/";
          
        },
      },{id: "post-视频支持",
        
          title: "视频支持",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/videos/";
          
        },
      },{id: "post-音频支持",
        
          title: "音频支持",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/audios/";
          
        },
      },{id: "post-chartjs-组件示例",
        
          title: "chartjs 组件示例",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/chartjs/";
          
        },
      },{id: "post-diff-code-组件示例",
        
          title: "diff code 组件示例",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/code-diff/";
          
        },
      },{id: "post-typograms-组件示例",
        
          title: "typograms 组件示例",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/typograms/";
          
        },
      },{id: "post-jupyter-组件示例",
        
          title: "jupyter 组件示例",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/jupyter-notebook/";
          
        },
      },{id: "post-tabs-组件示例",
        
          title: "tabs 组件示例",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/tabs/";
          
        },
      },{id: "post-vega-lite-组件示例",
        
          title: "vega lite 组件示例",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/vega-lite/";
          
        },
      },{id: "post-plotly-组件示例",
        
          title: "plotly 组件示例",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/plotly/";
          
        },
      },{id: "post-echarts-组件示例",
        
          title: "echarts 组件示例",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/echarts/";
          
        },
      },{id: "post-pseudocode-组件示例",
        
          title: "pseudocode 组件示例",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/pseudocode/";
          
        },
      },{id: "post-geojson-组件示例",
        
          title: "geojson 组件示例",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2018/geojson-map/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "projects-project-1",
          title: 'project 1',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_project/";
            },},{id: "projects-project-2",
          title: 'project 2',
          description: "a project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_project/";
            },},{id: "projects-project-3-with-very-long-name",
          title: 'project 3 with very long name',
          description: "a project that redirects to another website",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_project/";
            },},{id: "projects-project-4",
          title: 'project 4',
          description: "another without an image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_project/";
            },},{id: "projects-project-5",
          title: 'project 5',
          description: "a project with a background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_project/";
            },},{id: "projects-project-6",
          title: 'project 6',
          description: "a project with no image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_project/";
            },},{id: "projects-project-7",
          title: 'project 7',
          description: "with background image",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_project/";
            },},{id: "projects-project-8",
          title: 'project 8',
          description: "an other project with a background image and giscus comments",
          section: "Projects",handler: () => {
              window.location.href = "/projects/8_project/";
            },},{id: "projects-project-9",
          title: 'project 9',
          description: "another project with an image 🎉",
          section: "Projects",handler: () => {
              window.location.href = "/projects/9_project/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%74%6D%73%6A%6A%73%61%6E%67@%31%36%33.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/XuYuanzhe", "_blank");
        },
      },{
        id: 'social-wechat_qr',
        title: 'Wechat_qr',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://xuyuanzhe.github.io/", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
