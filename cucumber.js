module.exports = {
    default: {
        paths: [
            //'features/**/*.feature'
        ],

        require: [
            'support/**/*.js',
            'step-definitions/**/*.js'

        ],

        format: [
            "progress",
            "summary",
            "html:reports/cucumber-html-report.html",
            "json:reports/cucumber-json-report.json",
            // Allure
            "allure-cucumberjs/reporter"
        ],

        formatOptions: {
            snippetInterface: "async-await"
        },

        publishQuiet: true,
        parallel: 1,
        retry: 1
    }
};