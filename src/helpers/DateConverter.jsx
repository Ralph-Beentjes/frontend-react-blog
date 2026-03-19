function DateConverter(dateString){
    const dateOptions = {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    };

    const date = new Date(dateString);
    return date.toLocaleDateString('nl-NL', dateOptions);
}

export default DateConverter;