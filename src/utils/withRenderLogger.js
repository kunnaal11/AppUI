// utils/withRenderLogger.js
import React from 'react';

export default function withRenderLogger(WrappedComponent, screenName) {
  return function(props) {
    console.log(`🖥 Rendering Screen: ${screenName}`);
    return <WrappedComponent {...props} />;
  };
}
