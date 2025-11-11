// 班级网站功能脚本
class ClassWebsite {
    constructor() {
        this.studentsData = [];
        this.init();
    }

    // 初始化函数
    init() {
        try {
            this.loadStudentsData();
            // 由于同学展示功能被禁用，不再调用renderStudents()
            // this.renderStudents();
        } catch (error) {
            this.showError('加载数据失败: ' + error.message);
        }
    }

    // 加载学生数据
    loadStudentsData() {
        // 暂时禁用同学列表功能，但修复数据读取问题
        this.studentsData = [];
        // 由于同学展示功能被禁用，不再调用renderStudents()
        // this.renderStudents();
        
        // 测试读取JSON文件（虽然功能禁用，但确保读取逻辑正确）
        this.testJSONReading();
    }
    
    // 测试JSON文件读取
    async testJSONReading() {
        try {
            const response = await fetch('classuser.json');
            if (response.ok) {
                const data = await response.json();
                console.log('JSON文件读取成功:', data);
                // 这里可以设置数据，但功能被禁用所以不显示
                // this.studentsData = data.students || [];
                // this.renderStudents();
            }
        } catch (error) {
            console.log('JSON文件读取失败（正常，因为本地文件限制）:', error);
        }
    }
}

// 随机点名功能类
class RandomCallSystem {
    constructor() {
        console.log('初始化RandomCallSystem');
        
        this.studentsList = []; // 从settings.js加载的同学列表
        this.calledStudents = []; // 已点名的同学
        this.isCalling = false; // 是否正在点名
        this.callInterval = null; // 点名定时器
        
        // 获取DOM元素
        this.currentStudentElement = document.getElementById('current-student');
        this.calledStudentsElement = document.getElementById('called-students');
        this.startButton = document.getElementById('start-call');
        this.stopButton = document.getElementById('stop-call');
        this.resetButton = document.getElementById('reset-call');
        
        console.log('DOM元素:', {
            currentStudentElement: this.currentStudentElement,
            startButton: this.startButton,
            stopButton: this.stopButton,
            resetButton: this.resetButton
        });
        
        this.init();
    }
    
    // 初始化
    init() {
        // 从settings.js加载同学列表
        this.loadStudentsFromSettings();
        
        // 绑定事件
        this.bindEvents();
        
        // 更新界面
        this.updateUI();
    }
    
    // 从settings.js加载同学列表
    loadStudentsFromSettings() {
        // 使用setTimeout确保settings.js已经加载完成
        setTimeout(() => {
            if (typeof list !== 'undefined' && Array.isArray(list)) {
                this.studentsList = [...list]; // 创建副本以避免修改原数组
                console.log('从settings.js加载同学列表:', this.studentsList);
                this.updateUI(); // 更新界面显示
            } else {
                console.error('settings.js中未找到有效的同学列表');
                this.studentsList = [];
                this.updateUI(); // 更新界面显示
            }
        }, 100);
    }
    
    // 绑定事件
    bindEvents() {
        console.log('绑定事件监听器');
        
        if (this.startButton) {
            this.startButton.addEventListener('click', () => this.startCalling());
            console.log('开始点名按钮事件已绑定');
        } else {
            console.error('开始点名按钮未找到');
        }
        
        if (this.stopButton) {
            this.stopButton.addEventListener('click', () => this.stopCalling());
            console.log('停止点名按钮事件已绑定');
        } else {
            console.error('停止点名按钮未找到');
        }
        
        if (this.resetButton) {
            this.resetButton.addEventListener('click', () => this.resetCalling());
            console.log('重置按钮事件已绑定');
        } else {
            console.error('重置按钮未找到');
        }
    }
    
    // 开始点名
    startCalling() {
        console.log('开始点名按钮被点击');
        console.log('当前学生列表:', this.studentsList);
        console.log('已点名学生:', this.calledStudents);
        
        if (this.studentsList.length === 0) {
            console.log('学生列表为空');
            alert('没有可点名的同学！');
            return;
        }
        
        if (this.studentsList.length === this.calledStudents.length) {
            console.log('所有学生都已被点名');
            alert('所有同学都已被点名过了！');
            return;
        }
        
        this.isCalling = true;
        this.startButton.disabled = true;
        this.stopButton.disabled = false;
        this.currentStudentElement.classList.add('calling');
        
        console.log('开始随机点名');
        // 开始随机点名
        this.callInterval = setInterval(() => {
            this.randomCall();
        }, 100);
    }
    
    // 停止点名
    stopCalling() {
        this.isCalling = false;
        this.startButton.disabled = false;
        this.stopButton.disabled = true;
        this.currentStudentElement.classList.remove('calling');
        
        if (this.callInterval) {
            clearInterval(this.callInterval);
            this.callInterval = null;
        }
        
        // 将当前显示的同学添加到已点名单
        const currentName = this.currentStudentElement.textContent;
        if (currentName && currentName !== '点击开始点名' && !this.calledStudents.includes(currentName)) {
            this.calledStudents.push(currentName);
            this.updateCalledList();
        }
    }
    
    // 重置点名
    resetCalling() {
        this.stopCalling();
        this.calledStudents = [];
        this.currentStudentElement.textContent = '点击开始点名';
        this.updateCalledList();
    }
    
    // 随机点名
    randomCall() {
        // 获取尚未被点名的同学
        const availableStudents = this.studentsList.filter(student => 
            !this.calledStudents.includes(student)
        );
        
        if (availableStudents.length === 0) {
            this.stopCalling();
            return;
        }
        
        // 随机选择一名同学
        const randomIndex = Math.floor(Math.random() * availableStudents.length);
        const randomStudent = availableStudents[randomIndex];
        
        this.currentStudentElement.textContent = randomStudent;
    }
    
    // 更新已点名单
    updateCalledList() {
        this.calledStudentsElement.innerHTML = '';
        
        this.calledStudents.forEach((student, index) => {
            const li = document.createElement('li');
            li.textContent = `${index + 1}. ${student}`;
            this.calledStudentsElement.appendChild(li);
        });
    }
    
    // 更新界面
    updateUI() {
        // 显示可点名的同学数量
        const availableCount = this.studentsList.length - this.calledStudents.length;
        console.log(`可点名的同学数量: ${availableCount}`);
        
        // 更新当前学生显示区域
        if (this.currentStudentElement) {
            if (this.studentsList.length === 0) {
                this.currentStudentElement.textContent = '加载中...';
            } else if (this.calledStudents.length === this.studentsList.length) {
                this.currentStudentElement.textContent = '所有同学已点名';
            } else if (!this.isCalling) {
                this.currentStudentElement.textContent = '点击开始点名';
            }
        }
    }
}

// 页面加载完成后初始化随机点名系统
document.addEventListener('DOMContentLoaded', function() {
    // 初始化原有的班级网站功能（但同学展示功能被禁用）
    const classWebsite = new ClassWebsite();
    
    // 初始化随机点名系统
    const randomCallSystem = new RandomCallSystem();
});

// 为随机点名功能添加交互效果
window.addEventListener('load', function() {
    // 为点名按钮添加点击效果
    document.addEventListener('click', function(e) {
        const button = e.target.closest('.call-btn');
        if (button && !button.disabled) {
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 150);
        }
    });
});