function fetchData() {
    $.ajax({
        url: "https://jsonplaceholder.typicode.com/posts", // উদাহরণ API
        method: "GET",
        success: function(data) {
            console.log(data); 
        },
        error: function(error) {
            console.log("Error: ", error);
        }
    });
}