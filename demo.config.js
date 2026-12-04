const config = {
  address: "localhost",
  port: 8080,
  language: "en",
  logLevel: ["INFO", "LOG", "WARN", "ERROR", "DEBUG"],
  modules: [
    {
      module: "clock",
      position: "middle_center",
      config: {
        displaySeconds: false
      }
    },
    {
      module: "MMM-AlertExt",
      config: {
        log: {
          disabled: false
        }
      }
    }
  ]
};

module.exports = config;
