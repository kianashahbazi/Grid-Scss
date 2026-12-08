const { src, dest, watch, series } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
function buildStyles() {
  return src('scss/style.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(dest('./css'));
}
function watchTask() {
  watch('scss/**/*.scss', buildStyles);
}
exports.build = buildStyles;
exports.default = series(buildStyles, watchTask);