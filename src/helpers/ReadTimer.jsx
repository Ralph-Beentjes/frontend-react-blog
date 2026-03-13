function ReadTimer(content) {
    const words = content.trim().split(/\s+/).length;
    const hundredWords = words / 100;
    const timePerWord = hundredWords * 0.3;

    return Math.round(timePerWord);
}

export default ReadTimer;