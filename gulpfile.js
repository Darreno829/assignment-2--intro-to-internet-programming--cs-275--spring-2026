const { src, dest, watch, series } = require('gulp');
const eslint = require('gulp-eslint');
const stylelint = require('gulp-stylelint');
const babel = require('gulp-babel');
const htmlmin = require('gulp-htmlmin');
const browserSync = require('browser-sync').create();

// Lint JS
const lintJS = () =>
  src('js/*.js')
    .pipe(eslint())
    .pipe(eslint.format());

// Lint CSS
const lintCSS = () =>
  src('css/*.css')
    .pipe(stylelint({
      reporters: [{ formatter: 'string', console: true }]
    }));

// Transpile JS
const transpileJS = () =>
  src('js/*.js')
    .pipe(babel({ presets: ['@babel/env'] }))
    .pipe(dest('dist/js'));

// Serve
const serve = () => {
  browserSync.init({
    server: './'
  });

  watch('js/*.js', series(lintJS)).on('change', browserSync.reload);
  watch('css/*.css', series(lintCSS)).on('change', browserSync.reload);
  watch('*.html').on('change', browserSync.reload);
};

// Build
const build = () =>
  src('*.html')
    .pipe(htmlmin({ collapseWhitespace: true }))
    .pipe(dest('prod'));

// ✅ THIS IS WHAT YOU WERE MISSING
exports.default = series(lintJS, lintCSS, transpileJS, serve);
exports.build = build;
