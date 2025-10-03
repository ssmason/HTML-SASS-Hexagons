const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const postcss = require('gulp-postcss');
const browsersync = require('browser-sync').create();
const gutil = require('gulp-util');

const dir = {
    src: './',                // use relative paths
    build: './',       // where compiled CSS should go
    sass: './src/css/sass',   // added this for clarity
    images: './images/'
};

// CSS settings
var css = {
    src: dir.src + 'src/css/sass/style.scss',
    watch: dir.src + 'src/**/*',
    build: dir.build,
    sassOpts: {
        outputStyle: 'nested',
        imagePath: dir.images.build,
        precision: 3,
        errLogToConsole: true
    },
    processors: [
        require('postcss-assets')({
            loadPaths: ['images/'],
            basePath: dir.build,
            baseUrl: '/'
        }),
        require('css-mqpacker'),
        require('cssnano')
    ]
};

// CSS processing
gulp.task('css', () => {
    return gulp.src(css.src)
        .pipe(sass(css.sassOpts))
        .pipe(postcss(css.processors))
        .pipe(gulp.dest(css.build))
        .pipe(browsersync ? browsersync.reload({ stream: true }) : gutil.noop());
});

// For BrowserSync
const reload = (cb) => { browsersync.reload(); cb(); };