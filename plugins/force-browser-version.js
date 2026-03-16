const { withAppBuildGradle, withProjectBuildGradle } = require('expo/config-plugins');

function withForcedDeps(config) {
  // Force resolution in app/build.gradle
  config = withAppBuildGradle(config, (config) => {
    const contents = config.modResults.contents;

    const forceBlock = `
    configurations.all {
        resolutionStrategy {
            force 'androidx.browser:browser:1.8.0'
        }
    }`;

    if (!contents.includes('androidx.browser:browser')) {
      config.modResults.contents = contents.replace(
        /android\s*\{/,
        `android {\n${forceBlock}\n`
      );
    }

    return config;
  });

  // Force resolution + Kotlin metadata skip in all subprojects
  config = withProjectBuildGradle(config, (config) => {
    const contents = config.modResults.contents;

    const subprojectBlock = `
subprojects {
    configurations.all {
        resolutionStrategy {
            force 'androidx.browser:browser:1.8.0'
        }
    }
    tasks.withType(org.jetbrains.kotlin.gradle.tasks.KotlinCompile).configureEach {
        compilerOptions {
            freeCompilerArgs.addAll(['-Xskip-metadata-version-check'])
        }
    }
}`;

    if (!contents.includes('subprojects')) {
      config.modResults.contents = contents + '\n' + subprojectBlock;
    }

    return config;
  });

  return config;
}

module.exports = withForcedDeps;
